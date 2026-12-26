# Otaman

**Українською нижче · [English](#english)**

Otaman це двопанельний файловий менеджер для Windows, Ubuntu, macOS і Android. Дві панелі поруч, кожна дія є на клавіатурі, а все потрібне вже всередині: архіви, сервери, перегляд документів, пошук, порівняння. Інтерфейс українською, англійською та російською.

![Дві панелі: документи й мініатюри фото](images/uk/1-panels.webp)

## Завантажити

Файли лежать у [релізах](../../releases), у розділі **Assets**, по одному на систему. Версію вказано в імені.

| Система | Файл | Як запустити |
| --- | --- | --- |
| Windows 10 і 11 | `Otaman-…-windows-x64.exe` | Просто відкрийте, встановлювати не треба. Налаштування лежать поруч, тож програму можна носити на флешці. |
| macOS | `Otaman-…-macos-….dmg` | Перетягніть Otaman у «Програми». Файл `universal` підходить і для Intel, і для Apple Silicon. |
| Ubuntu 22.04 і новіші | `Otaman-…-ubuntu-amd64.deb` | `sudo apt install ./Otaman-….deb` |
| Android 8 і новіші | `Otaman-…-android-arm64.apk` | Відкрийте файл на телефоні й дозвольте встановлення. Нова версія ставиться поверх старої. |

Збірки не мають платного підпису видавця, тому під час першого запуску система може попередити. У Windows натисніть «Докладніше», потім «Усе одно виконати».

### Якщо Mac не відкриває Otaman

Спершу перетягніть Otaman у «Програми» і спробуйте відкрити. Якщо з'явилося попередження, підійде один зі способів.

1. **У параметрах.** Закрийте попередження, відкрийте «Системні параметри» → «Приватність і безпека». Унизу, у розділі «Безпека», натисніть «Все одно відкрити» і введіть пароль. Кнопку видно приблизно годину після спроби запуску.
2. **У «Терміналі».** Якщо кнопки немає або система пише, що програму пошкоджено, виконайте:

```sh
xattr -dr com.apple.quarantine /Applications/Otaman.app
```

Команда знімає позначку «завантажено з інтернету» лише з Otaman, захист Mac лишається увімкненим. Після кожної нової версії, завантаженої через браузер, це треба повторити.

## Що вміє

### Файли
- **Дві панелі з вкладками**, диски, обране й історія папок, командний рядок, термінал у потрібній папці.
- **Копіювання й перенесення** у фоні та з чергою. Якщо копіювання обірвалося, його можна продовжити. Останню дію можна скасувати.
- **Перейменування багатьох файлів** за шаблоном, контрольні суми, розрізання й склеювання, пошук дублікатів.
- **Кольорові мітки**, коментарі, позначки Git, свої стовпці й мініатюри.
- **Друк** списку файлів, а також тексту, документа, таблиці або картинки.

### Перегляд і редагування
- **Документи й таблиці:** PDF, DOCX, ODT, RTF, DOC, XLSX, XLS, ODS, CSV, Markdown, HTML. Word показується справжніми аркушами: A3, A4, A5, книжкові й альбомні.
- **Книги й бази:** EPUB, FB2, SQLite, DBF.
- **Картинки, зокрема HEIC, XCF і PSD, аудіо й відео.** Картинки можна повертати, обрізати й перетворювати, зокрема пачкою. Відомості про знімок (EXIF) видно, місце зйомки відкривається на карті, а дату й місце можна виправити або прибрати.
- **Редактор тексту** з підсвіткою коду й шістнадцятковий редактор.
- **Розпізнавання тексту** на картинках і сканах, без надсилання будь-куди.

### Архіви
- **ZIP, 7z, TAR та інші відкриваються як папки:** файли в них можна додавати, видаляти й редагувати.
- **RAR та ISO** відкриваються для читання. RAR можна змінювати, якщо на комп'ютері є програма rar.

### Мережа
- **SFTP, FTP, FTPS, WebDAV, S3 і Google Диск** працюють як звичайні папки.
- **Комп'ютери й спільні папки** у вашій мережі, а також **власні комп'ютери**: два Otaman, зокрема на телефоні, відкривають файли один одного. А **поділитися файлами через браузер** можна й з тим, у кого Otaman немає: за QR-кодом, без встановлення.
- **Телефон Android** через USB-кабель.

### Папки й диски
- **Пошук** за іменем і вмістом, зокрема в архівах і документах.
- **Порівняння та синхронізація папок** із завданнями за розкладом.
- **Карта диска**, процеси, порти й те, яка програма тримає файл.
- **Власні плагіни** будь-якою мовою: нові команди, перегляд рідкісних форматів, архіви, хмари й стовпці. Посібник є в довідці, `F1`.

<table>
<tr>
<td width="50%"><img src="images/uk/3-quickview.webp" alt="Швидкий перегляд"><br><b>Швидкий перегляд.</b> Вміст файлу поруч зі списком.</td>
<td width="50%"><img src="images/uk/6-search.webp" alt="Пошук файлів"><br><b>Пошук.</b> За іменем, вмістом, датою та розміром.</td>
</tr>
<tr>
<td><img src="images/uk/5-network.webp" alt="Розділ «Мережа»"><br><b>Мережа.</b> Сервери, хмари та сусідні комп'ютери.</td>
<td><img src="images/uk/7-sync.webp" alt="Синхронізація папок"><br><b>Синхронізація.</b> Спершу видно, що зміниться.</td>
</tr>
<tr>
<td><img src="images/uk/8-map.webp" alt="Карта диска"><br><b>Карта диска.</b> Що займає місце.</td>
<td><img src="images/uk/4-editor.webp" alt="Редактор"><br><b>Редактор.</b> Підсвітка коду, кодування, заміна.</td>
</tr>
<tr>
<td colspan="2"><img src="images/uk/2-dos.webp" alt="Синя тема"><br><b>Теми.</b> Денна, нічна, синя в дусі DOS або власна.</td>
</tr>
</table>

### На телефоні

Ті самі дві панелі, але під палець: сусідня відкривається помахом. Архіви відкриваються як папки, документи, книги й картинки показує сам Otaman. Є кошик, пошук, карта диска й синхронізація папок. Сервери SFTP, FTP, WebDAV, S3 і Google Диск відкриваються й тут, а підключення переносяться з комп'ютера одним файлом.

<table>
<tr>
<td width="25%"><img src="images/uk/phone-1-list.webp" alt="Файли"><br><b>Файли.</b> Дві панелі, а за потреби й більше.</td>
<td width="25%"><img src="images/uk/phone-2-photos.webp" alt="Фото"><br><b>Фото.</b> Папка сіткою з мініатюрами.</td>
<td width="25%"><img src="images/uk/phone-3-select.webp" alt="Виділення"><br><b>Виділення.</b> Скопіювати, перенести, надіслати.</td>
<td width="25%"><img src="images/uk/phone-4-menu.webp" alt="Меню"><br><b>Меню.</b> Карта диска, дублікати, синхронізація, сервери.</td>
</tr>
</table>

Повна довідка є в самій програмі, її відкриває `F1`. Знімки зроблено на Ubuntu та в емуляторі Android, папки й сервери на них вигадані.

---

<h1 id="english">Otaman in English</h1>

Otaman is a two-panel file manager for Windows, Ubuntu, macOS and Android. Two panels side by side, a key for every action, and everything you need already inside: archives, servers, document viewing, search and comparison. The interface is in English, Ukrainian and Russian.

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
