# MediaFire Plus | Gopeed Extension

A MediaFire link resolver for **Gopeed**. Paste a supported MediaFire file or folder link into Gopeed and let MediaFire Plus prepare the downloadable items.

## What it can do

| Feature | Details |
|---|---|
| **Direct file resolving** | Finds the direct download URL for supported MediaFire file links. |
| **Folder scanning** | Reads the contents of a MediaFire folder. |
| **Nested folders** | Recursively scans subfolders, not just the top-level folder. |
| **Folder structure** | Keeps subfolder paths when preparing the files for Gopeed. |
| **Large folder listings** | Reads folder contents in pages of up to 100 entries. |
| **File information** | Uses MediaFire file information when available for the filename and size. |
| **Duplicate-folder protection** | Tracks visited folder keys to avoid scanning the same folder repeatedly. |
| **Partial failure handling** | Skips individual files that fail to resolve and writes a warning to the Gopeed log. |
| **Safer filenames** | Replaces characters that are invalid in file and folder names. |

## Link support

The manifest listens for links on these hosts:

- `mediafire.com`
- `www.mediafire.com`
- `m.mediafire.com`
- `app.mediafire.com`
- `mfi.re`

The resolver recognizes supported file and folder URL patterns, including common file paths and folder links. Not every possible MediaFire URL format is guaranteed to work.

## Install

1. Copy the repository address:  
   `https://github.com/annnaelena69-cmd/gopeed-mediafire-plus`
2. Open **Gopeed → Extensions**.
3. Choose the option to add an extension from a Git repository.
4. Paste the repository address, install **MediaFire Plus**, and enable it.

## How to use

**For one file**

1. Copy its supported MediaFire link.
2. Paste the link into Gopeed.
3. MediaFire Plus attempts to resolve the direct download URL and returns the file to Gopeed.

**For a folder**

1. Copy the MediaFire folder link.
2. Paste it into Gopeed.
3. MediaFire Plus reads the folder contents and walks through its subfolders.
4. Review the files Gopeed displays, then create the download task.

## Limitations and troubleshooting

- Password-protected files are skipped.
- Empty or private folders may not return downloadable files.
- MediaFire can block or rate-limit requests (for example, HTTP 403 or 429).
- Browser verification or CAPTCHA challenges can prevent automatic link resolution.
- Files that fail individually are reported in the Gopeed log; if all files fail, the folder task cannot be created.
- The extension depends on MediaFire's current page and API responses, which may change.

## Project files

- `manifest.json` — extension name, author, version, icon, and URL matching rules.
- `index.js` — link parsing, MediaFire API requests, folder traversal, and direct-link extraction.
- `icon.svg` — MediaFire Plus icon.

## Credits

**MediaFire Plus**  
Author: [annnaelena69-cmd](https://github.com/annnaelena69-cmd)  
Source: [GitHub repository](https://github.com/annnaelena69-cmd/gopeed-mediafire-plus)

---

*Built for Gopeed with JavaScript and the Gopeed extension API.*
