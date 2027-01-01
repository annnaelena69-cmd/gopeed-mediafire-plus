# Gopeed Extension: MediaFire Plus

Download files and folders from MediaFire directly in Gopeed. MediaFire Plus automatically resolves supported MediaFire links into direct download URLs and can discover files inside folders and nested subfolders.

## Features

- Automatic extraction of direct download links from supported MediaFire file URLs.
- Support for MediaFire folder links.
- Recursive folder scanning, including nested subfolders.
- Preserves folder structure when preparing folder downloads.
- Handles large folder listings in multiple API chunks.
- Skips files that cannot be resolved and reports them in the Gopeed log.
- Lightweight JavaScript implementation with no additional dependencies.

## Supported Links

- MediaFire file links
- MediaFire folder links
- Supported MediaFire mobile and short-link domains

## Installation

1. Copy this repository URL: `https://github.com/annnaelena69-cmd/gopeed-mediafire-plus`
2. Open Gopeed and go to **Extensions**.
3. Select the option to add an extension from a repository URL.
4. Paste the repository URL, then install and enable **MediaFire Plus**.

## Usage

1. Copy a supported MediaFire file or folder link.
2. Paste the link into Gopeed to create a download task.
3. For a file link, the extension resolves its direct download URL.
4. For a folder link, the extension lists files in the folder and its nested subfolders.
5. Review the files and create the download task.

## Notes

- Password-protected files may not be downloadable through the extension.
- MediaFire may require browser verification or temporarily limit requests.
- If a link cannot be resolved, open it in a browser or try again later.
- Files that fail to resolve are skipped and reported in the Gopeed log.

## Development

This extension is built with JavaScript and follows the Gopeed extension API.

- `manifest.json`: Extension metadata and event configuration.
- `index.js`: MediaFire link parsing, folder traversal, and direct download URL resolution.
- `icon.svg`: MediaFire Plus extension icon.

## License

MIT License.

## Author

annnaelena69-cmd

---

**MediaFire Plus**  
GitHub: https://github.com/annnaelena69-cmd/gopeed-mediafire-plus
