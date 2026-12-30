# Otaman

**[otaman.diy-app.org](https://otaman.diy-app.org/)** · [Releases](../../releases) · [Discussions](../../discussions)

Otaman is a two-panel file manager for Windows, macOS, Linux and Android. Two panels side by side, a key for every action, and everything you need already inside: archives, servers, document viewing, search and comparison. The interface is in English, Ukrainian and Russian.

![Two panels: documents and photo thumbnails](images/en/1-panels.webp)

## Download

The files are in the [releases](../../releases) under **Assets**, one for each system. The version is in the file name.

| System | File | How to start |
| --- | --- | --- |
| Windows 10 and 11 | `Otaman-…-windows-x64.exe` | Just open it, there is nothing to install. Settings are kept next to it, so you can carry the program on a USB stick. It can add itself to the Start menu if you ask. |
| macOS | `Otaman-…-macos-….dmg` | Drag Otaman to Applications. The `universal` file suits both Intel and Apple Silicon. |
| Linux: Ubuntu 22.04 and later | `Otaman-…-ubuntu-amd64.deb` | `sudo apt install ./Otaman-….deb` |
| Linux: other distributions | `Otaman-…-linux-x86_64.AppImage` | Allow running it in the file properties and open it, there is nothing to install. |
| Android 8 and newer | `Otaman-…-android-arm64.apk` | Open the file on the phone and allow the installation. A new version installs over the old one. |

Later versions download right in Otaman with one button, and before updating you see what is new.

The builds have no paid publisher signature, so the system may warn you on the first start. On Windows, choose “More info”, then “Run anyway”.

### If the Mac does not open Otaman

First drag Otaman to Applications and try to open it. If a warning appears, use one of these ways.

1. **In the settings.** Close the warning and open System Settings → Privacy & Security. At the bottom, under Security, click “Open Anyway” and enter your password. The button is there for about an hour after you try to open the program.
2. **In Terminal.** If there is no button, or the system says the program is damaged, run:

```sh
xattr -dr com.apple.quarantine /Applications/Otaman.app
```

The command removes the “downloaded from the internet” mark from Otaman only, the protection of the Mac stays on. Repeat it after each new version downloaded with a browser.

## Features

### Files
- **Two panels with tabs**, drives, favourites and folder history, a command line, and a terminal in the folder you need.
- **Copying and moving** in the background and in a queue. An interrupted copy can be continued. The last 20 actions can be undone.
- **Renaming many files** by a template, checksums, splitting and joining, finding duplicates.
- **Similar photos:** almost identical shots side by side, the best one marked, and one press sends the rest to the trash.
- **Colour labels**, comments, Git marks, your own columns, a view of its own for each folder, and thumbnails, video frames included.
- **Printing** a file list, a text, a document, a spreadsheet or a picture.

### Viewing and editing
- **Documents and spreadsheets:** PDF, DOCX, ODT, RTF, DOC, XLSX, XLS, ODS, CSV, Markdown, HTML. Word files are shown as real sheets: A3, A4, A5, portrait and landscape.
- **Books and databases:** EPUB, FB2, SQLite, DBF.
- **Pictures, HEIC, XCF and PSD included, audio and video.** Pictures can be turned, cropped and converted, many at once too. Photo details (EXIF) are shown, the place opens on a map, and the date and place can be fixed or removed.
- **An image editor:** colour curves and a histogram, straightening, cropping, drawing with a pen, arrows, captions, and blurring what others should not see.
- **Who signed a document:** above a PDF, an Office file or a file with a .p7s signature you see who signed it and whether it has changed since.
- **A text editor** with code highlighting, and a hex editor.
- **Text recognition** in pictures and scans, with nothing sent anywhere.
- **Windows programs:** `F3` on an EXE or DLL shows the version, publisher, signature and libraries. The icon, name and version can be changed, and the result goes into a new file.

### Archives
- **ZIP, 7z, TAR and others open as folders:** you can add, delete and edit files inside.
- **RAR and ISO** open for reading. RAR can be changed if the rar program is on the computer.

### Network
- **SFTP, FTP, FTPS, WebDAV, S3, Google Drive, Dropbox and OneDrive** work like ordinary folders. Google Drive, Dropbox and OneDrive need your own key once, the steps are in the help.
- **Computers and shared folders (SMB)** on your network, and **your own computers**: two copies of Otaman, a phone included, open each other's files, and “Send to device…” delivers files straight to the other one. You can also **share files through a browser** with someone who has no Otaman: by QR code, with nothing to install.
- **An Android phone** over a USB cable. New photos from the phone can copy themselves to the computer over Wi-Fi.

### Folders and disks
- **Search** by name and content, inside archives and documents too.
- **Comparing and synchronising folders**, with scheduled tasks.
- **A disk map**, processes, ports, and which program is holding a file.
- **Plugins** in any language: new commands, viewing of rare formats, archives, clouds and columns. They install and update from an archive, and the guide for writing your own is in the help, `F1`.
- **[APK viewer](https://otaman.diy-app.org/en/plugins/apk/)**, a separate plugin: the version, permissions, screens and signature of an Android app on `F3`. In its own window you can edit the translations and build a new APK.
- **[Copying with rsync](https://otaman.diy-app.org/en/plugins/rsync/)**, a separate plugin: only what has changed goes to the server, and many small files travel in one stream.
- **[Document signing](https://otaman.diy-app.org/en/plugins/sign/)**, a separate plugin: signs files with your own key right on the computer.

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
<td><img src="images/en/15-similar.webp" alt="Similar photos"><br><b>Similar photos.</b> The best shot is already marked.</td>
<td><img src="images/en/12-rename.webp" alt="Batch renaming"><br><b>Batch renaming.</b> The new names show at once.</td>
</tr>
<tr>
<td><img src="images/en/17-exe.webp" alt="Details of a Windows program"><br><b>Windows programs.</b> Version, publisher, signature and icons.</td>
<td><img src="images/en/16-apk.webp" alt="APK viewer"><br><b>APK viewer.</b> The version and permissions of an Android app.</td>
</tr>
<tr>
<td colspan="2"><img src="images/en/2-dos.webp" alt="Blue theme"><br><b>Themes.</b> Day, night, blue in the spirit of DOS, or your own.</td>
</tr>
</table>

### Android version

Two panels, as on the computer: swipe to see the other one. Archives open as folders, and Otaman itself shows documents, books and pictures. There is a trash, undo, batch renaming, colour labels, search, a disk map, similar photos and folder synchronising.

- **Servers and clouds** open here too, and connections move over from the computer in one file.
- **The “Photos” feed:** pictures and videos from all folders by month, with details and a map below each photo. The editor changes light and colour, draws with a finger and blurs what others should not see.
- **A video and music player** with subtitles and a floating window. Video from a server or a computer plays without downloading.
- **Apps** can be saved as APK files, and .apks, .apkm and .xapk sets install right from the list.

<table>
<tr>
<td width="25%"><img src="images/en/phone-1-list.webp" alt="Files"><br><b>Files.</b> Two panels, and more if you need them.</td>
<td width="25%"><img src="images/en/phone-2-photos.webp" alt="Photos"><br><b>Photos.</b> A folder as a grid of thumbnails.</td>
<td width="25%"><img src="images/en/phone-3-select.webp" alt="Selecting"><br><b>Selecting.</b> Copy, move, send.</td>
<td width="25%"><img src="images/en/phone-4-menu.webp" alt="Menu"><br><b>Menu.</b> Labels, disk map, duplicates, similar photos.</td>
</tr>
</table>

The full help is in the program itself, press `F1`. The screenshots were taken on Linux and in the Android emulator; the folders and servers in them are made up.

---

<sub>For the owner: after uploading a new build, refresh the download links on the website right away with [Run workflow](https://github.com/alexsumf-blip/otaman-app/actions/workflows/site.yml). Otherwise they refresh by themselves every three hours.</sub>
