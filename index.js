const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
const API = 'https://www.mediafire.com/api/1.5/';

function fail(msg) { throw new MessageError('MediaFire: ' + msg); }

function parse(url) {
  let m = url.match(/\/folder\/([a-z0-9]+)/i) || url.match(/\/\?(?:sharekey=)?([a-z0-9]{13,})(?:$|[&#])/i) || url.match(/#([a-z0-9]{13})$/i);
  if (m) return { folder: m[1] };
  m = url.match(/\/(?:file|file_premium|view|download|listen|watch)\/([a-z0-9]+)/i) ||
      url.match(/(?:download\.php)?\/?\?(?:quickkey=)?([a-z0-9]{11}|[a-z0-9]{15})(?:$|[&#])/i);
  return m ? { file: m[1] } : null;
}

async function expandShortLink(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': UA },
    redirect: 'follow'
  });
  let finalUrl = res.url || '';
  if (!finalUrl || finalUrl === url) {
    const loc = res.headers.get('location');
    if (loc) finalUrl = loc.startsWith('/') ? 'https://www.mediafire.com' + loc : loc;
  }
  if (!/^https?:\/\/(?:[a-z0-9-]+\.)*mediafire\.com\//i.test(finalUrl)) {
    fail('short link tidak berhasil diarahkan ke halaman MediaFire');
  }
  return finalUrl;
}

function decode64(s) {
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  let bits = 0, n = 0, out = '';
  for (const c of s.replace(/=+$/, '')) {
    const v = abc.indexOf(c);
    if (v < 0) continue;
    bits = ((bits << 6) | v) & 0xffffff;
    n += 6;
    if (n >= 8) { n -= 8; out += String.fromCharCode((bits >> n) & 255); }
  }
  return out;
}

const DIRECT = /^https?:\/\/download[\w-]*\.mediafire\.com\//i;

function extract(html) {
  const tags = html.match(/<a\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const s = tag.match(/data-scrambled-url=["']([^"']+)["']/i);
    if (s) {
      const u = decode64(s[1]);
      if (DIRECT.test(u)) return u;
    }
    const h = tag.match(/href=["']([^"']+)["']/i);
    if (h) {
      const u = h[1].replace(/&amp;/g, '&');
      if (DIRECT.test(u)) return u;
    }
  }
  const m = html.match(/https?:\/\/download[\w-]*\.mediafire\.com\/[^"'\s<>\\]+/i);
  return m ? m[0] : null;
}

async function directLink(key) {
  let url = 'https://www.mediafire.com/file/' + key + '/file';
  for (let i = 0; i < 5; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'manual' });
    const loc = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && loc) {
      url = loc.startsWith('/') ? 'https://www.mediafire.com' + loc : loc;
      if (DIRECT.test(url)) return url;
      if (/error\.php/i.test(url)) fail('file sudah dihapus, diblokir, atau link salah');
      continue;
    }
    if (res.status === 403 || res.status === 429) fail('akses ditolak (HTTP ' + res.status + '), coba ganti jaringan atau tunggu sebentar');
    const html = await res.text();
    const link = extract(html);
    if (link) return link;
    if (/cf-challenge|challenge-platform|g-recaptcha/i.test(html)) fail('diminta verifikasi captcha, buka link di browser dulu');
    if (/passwordPrompt|password protected/i.test(html)) fail('file dilindungi password');
    fail('link unduhan tidak ditemukan (HTTP ' + res.status + ')');
  }
  fail('terlalu banyak redirect');
}

async function api(path) {
  const res = await fetch(API + path + '&response_format=json', { headers: { 'User-Agent': UA } });
  const body = (await res.json()).response;
  if (!body || body.result !== 'Success') fail((body && body.message) || 'API gagal');
  return body;
}

const clean = (s) => String(s).replace(/[\\/:*?"<>|]/g, '_').replace(/^\.+$/, '_');

const toFile = async (key, name, size, path) => ({
  name: clean(name),
  path: path,
  size: Number(size) || 0,
  req: { url: await directLink(key), extra: { header: { 'User-Agent': UA, Referer: 'https://www.mediafire.com/' } } },
});

async function list(key, type) {
  let all = [];
  for (let chunk = 1; ; chunk++) {
    const c = (await api('folder/get_content.php?folder_key=' + key + '&content_type=' + type + '&chunk=' + chunk + '&chunk_size=100')).folder_content;
    all = all.concat(c[type] || []);
    if (c.more_chunks !== 'yes') return all;
  }
}

async function walk(key, path, files, errors, seen) {
  if (seen[key]) return;
  seen[key] = true;
  for (const f of await list(key, 'files')) {
    try {
      if (f.password_protected === 'yes') fail('file dilindungi password');
      files.push(await toFile(f.quickkey, f.filename, f.size, path));
    } catch (e) {
      errors.push(f.filename);
      gopeed.logger.warn(f.filename + ': ' + e.message);
    }
  }
  for (const d of await list(key, 'folders')) {
    await walk(d.folderkey, path ? path + '/' + clean(d.name) : clean(d.name), files, errors, seen);
  }
}

gopeed.events.onResolve(async (ctx) => {
  let inputUrl = ctx.req.url;
  if (/^https?:\/\/(?:www\.)?mfi\.re\//i.test(inputUrl)) {
    inputUrl = await expandShortLink(inputUrl);
  }
  const target = parse(inputUrl);
  if (!target) fail('format link tidak dikenali');

  if (target.file) {
    let info = {};
    try { info = (await api('file/get_info.php?quick_key=' + target.file)).file_info; } catch (e) { gopeed.logger.warn(e.message); }
    let fromUrl = (inputUrl.match(/\/(?:file|file_premium)\/[a-z0-9]+\/([^/?#]+)/i) || [])[1];
    try { fromUrl = fromUrl && decodeURIComponent(fromUrl.replace(/\+/g, ' ')); } catch (e) {}
    const file = await toFile(target.file, info.filename || fromUrl || target.file, info.size, '');
    ctx.res = { name: '', files: [file] };
    return;
  }

  const info = (await api('folder/get_info.php?folder_key=' + target.folder)).folder_info;
  const files = [], errors = [];
  await walk(target.folder, '', files, errors, {});
  if (!files.length) fail(errors.length ? 'semua file gagal diambil' : 'folder kosong atau privat');
  if (errors.length) gopeed.logger.warn(errors.length + ' file dilewati: ' + errors.join(', '));
  ctx.res = { name: clean(info.name), files: files };
});