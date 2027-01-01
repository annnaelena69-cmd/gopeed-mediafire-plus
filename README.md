# Gopeed Extension: MediaFire Plus

Download files and folders from MediaFire directly through Gopeed. MediaFire Plus resolves MediaFire links and prepares downloadable files for Gopeed, including files inside nested folders.

## Features

- **Single-file downloads:** Resolve supported MediaFire file links into direct download URLs.
- **Folder downloads:** Retrieve files from MediaFire folders.
- **Nested folder support:** Recursively discover files inside subfolders while preserving their folder structure.
- **Automatic link resolution:** Resolve download links without manually opening each file page.
- **Large folder listing support:** Retrieve folder contents in multiple API chunks.
- **Clear error reporting:** Log files that could not be resolved and report common issues such as protected files, unavailable links, or verification challenges.
- **Lightweight:** Built with JavaScript using the Gopeed extension API.

## Supported Links

- MediaFire file links
- MediaFire folder links
- Supported MediaFire mobile and short-link domains

## Installation

1. Copy this repository URL:
   `https://github.com/annnaelena69-cmd/gopeed-mediafire-plus`
2. Open Gopeed and go to **Extensions**.
3. Use the add-extension option and paste the repository URL.
4. Install and enable **MediaFire Plus**.

## Usage

1. Copy a supported MediaFire file or folder link.
2. Paste the link into Gopeed to create a download task.
3. For a folder link, MediaFire Plus discovers files in the folder and its subfolders.
4. Review the selected files and create the download task.

## Notes

- Password-protected files may not be downloadable through the extension.
- MediaFire may require browser verification or temporarily limit requests. If that happens, try opening the link in a browser or retrying later.
- Files that cannot be resolved are skipped and reported in the Gopeed log.

## Development

The extension is built with JavaScript and uses the Gopeed extension API.

- `manifest.json`: Extension metadata and event configuration.
- `index.js`: MediaFire link parsing, folder traversal, and direct download URL resolution.
- `icon.svg`: MediaFire Plus extension icon.

## License

MIT License. See the `LICENSE` file for details, if included in this repository.

---

**MediaFire Plus**  
Maintained by [annnaelena69-cmd](https://github.com/annnaelena69-cmd).
