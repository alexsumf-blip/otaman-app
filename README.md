# Otaman

**[otaman.diy-app.org](https://otaman.diy-app.org/)** · [Releases](../../releases) · [Discussions](../../discussions)

Otaman is a two-panel file manager for Windows, Ubuntu, macOS and Android. Two panels side by side, a key for every action, and everything you need already inside: archives, servers, document viewing, search and comparison.

![Two panels: documents and photo thumbnails](images/en/1-panels.webp)

## Download

The files are in the [releases](../../releases) under **Assets**, one for each system. The version is in the file name.

| System | File | How to start |
| --- | --- | --- |
| Windows 10 and 11 | `Otaman-…-windows-x64.exe` | Just open it, there is nothing to install. Settings are kept next to it, so you can carry the program on a USB stick. |
| macOS | `Otaman-…-macos-….dmg` | Drag Otaman to Applications. The `universal` file suits both Intel and Apple Silicon. |
| Ubuntu 22.04 and later | `Otaman-…-ubuntu-amd64.deb` | `sudo apt install ./Otaman-….deb` |
| Android 8 and newer | `Otaman-…-android-arm64.apk` | Open the file on the phone and allow the installation. A new version installs over the old one. |

The builds have no paid publisher signature, so the system may warn you on the first start. On Windows, choose “More info”, then “Run anyway”.

### If the Mac does not open Otaman

First drag Otaman to Applications and try to open it. If a warning appears, use one of these ways.

1. **In the settings.** Close the warning and open System Settings → Privacy & Security. At the bottom, under Security, click “Open Anyway” and enter your password. The button is there for about an hour after you try to open the program.
2. **In Terminal.** If there is no button, or the system says the program is damaged, run:

```sh
xattr -dr com.apple.quarantine /Applications/Otaman.app
```

The command removes the “downloaded from the internet” mark from Otaman only, the protection of the Mac stays on. Repeat it after each new version downloaded with a browser.

## What it can do

### Files
- **Two panels with tabs**, drives, favourites and folder history, a command line, and a terminal in the folder you need.
- **Copying and moving** in the background and in a queue. An interrupted copy can be continued. The last action can be undone.
- **Renaming many files** by a template, checksums, splitting and joining, finding duplicates.
- **Colour labels**, comments, Git marks, your own columns, and thumbnails.
- **Printing** a file list, a text, a document, a spreadsheet or a picture.

### Viewing and editing
- **Documents and spreadsheets:** PDF, DOCX, ODT, RTF, DOC, XLSX, XLS, ODS, CSV, Markdown, HTML. Word files are shown as real sheets: A3, A4, A5, portrait and landscape.
- **Books and databases:** EPUB, FB2, SQLite, DBF.
- **Pictures, HEIC, XCF and PSD included, audio and video.** Pictures can be turned, cropped and converted, many at once too. Photo details (EXIF) are shown, the place opens on a map, and the date and place can be fixed or removed.
- **A text editor** with code highlighting, and a hex editor.
- **Text recognition** in pictures and scans, with nothing sent anywhere.

### Archives
- **ZIP, 7z, TAR and others open as folders:** you can add, delete and edit files inside.
- **RAR and ISO** open for reading. RAR can be changed if the rar program is on the computer.

### Network
- **SFTP, FTP, FTPS, WebDAV, S3 and Google Drive** work like ordinary folders.
- **Computers and shared folders** on your network, and **your own computers**: two copies of Otaman, a phone included, open each other's files. And you can **share files through a browser** with someone who has no Otaman: by QR code, with nothing to install.
- **An Android phone** over a USB cable.

### Folders and disks
- **Search** by name and content, inside archives and documents too.
- **Comparing and synchronising folders**, with scheduled tasks.
- **A disk map**, processes, ports, and which program is holding a file.
- **Your own plugins** in any language: new commands, viewing of rare formats, archives, clouds and columns. The guide is in the help, `F1`.

<table>
<tr>
<td width="50%"><img src="images/en/3-quickview.webp" alt="Quick view"><br><b>Quick view.</b> The contents of a file next to the list.</td>
<td width="50%"><img src="images/en/6-search.webp" alt="Finding files"><br><b>Search.</b> By name, content, date and size.</td>
</tr>
<tr>
<td><img src="images/en/5-network.webp" alt="The Network section"><br><b>Network.</b> Servers, clouds and computers nearby.</td>
<td><img src="images/en/7-sync.webp" alt="Synchronising folders"><br><b>Synchronising.</b> See what will change first.</td>
</tr>
<tr>
<td><img src="images/en/8-map.webp" alt="Disk map"><br><b>Disk map.</b> What takes up the space.</td>
<td><img src="images/en/4-editor.webp" alt="Editor"><br><b>Editor.</b> Code highlighting, encodings, replace.</td>
</tr>
<tr>
<td colspan="2"><img src="images/en/2-dos.webp" alt="Blue theme"><br><b>Themes.</b> Day, night, blue in the spirit of DOS, or your own.</td>
</tr>
</table>

### On the phone

The same two panels, made for a finger: swipe to see the other one. Archives open as folders, and Otaman itself shows documents, books and pictures. There is a trash, search, a disk map and folder synchronising. SFTP, FTP, WebDAV, S3 and Google Drive servers open here too, and connections move over from the computer in one file.

<table>
<tr>
<td width="25%"><img src="images/en/phone-1-list.webp" alt="Files"><br><b>Files.</b> Two panels, and more if you need them.</td>
<td width="25%"><img src="images/en/phone-2-photos.webp" alt="Photos"><br><b>Photos.</b> A folder as a grid of thumbnails.</td>
<td width="25%"><img src="images/en/phone-3-select.webp" alt="Selecting"><br><b>Selecting.</b> Copy, move, send.</td>
<td width="25%"><img src="images/en/phone-4-menu.webp" alt="Menu"><br><b>Menu.</b> Disk map, duplicates, synchronising, servers.</td>
</tr>
</table>

The full help is in the program itself, press `F1`. The screenshots were taken on Ubuntu and in the Android emulator; the folders and servers in them are made up.

---

<sub>For the owner: after uploading a new build, refresh the download links on the website right away with [Run workflow](https://github.com/alexsumf-blip/otaman-app/actions/workflows/site.yml). Otherwise they refresh by themselves every three hours.</sub>
