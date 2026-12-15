# QR Scanner: Select the Code

🇺🇦 [Українська версія](README.uk.md)

A Chrome and Edge extension that reads QR codes right on the web page. Drag a box around a code, corner to corner, and the extension decodes it — no phone or camera needed.

![Selecting a QR code on a page](docs/screenshot.png)

## Features

- Select a QR code on any page with a rectangle, like a screenshot tool.
- Works in fullscreen textbooks, PDFs opened in the browser and on zoomed-in pages.
- The decoded text is copied to the clipboard automatically.
- The result card has **Open** (for links), **Copy** and **Again** buttons.
- Three ways to start: the toolbar button, <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Q</kbd>, or right-click → «Сканувати QR-код».
- Works offline and sends nothing anywhere: the code is decoded inside your browser.
- Only `http` and `https` links can be opened; other text is just shown and copied.

## Install (without the Chrome Web Store)

1. Download `qr-scanner-extension-vX.Y.Z.zip` from the [latest release](https://github.com/whyuxavier/qr-scanner-extension/releases/latest) and unzip it.
2. Open `chrome://extensions` (or `edge://extensions` in Edge).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and choose the unzipped folder (the one with `manifest.json`).
5. Pin the extension: click the puzzle icon next to the address bar → pin.

To update, replace the folder with the new version and click **Reload** on the extension card.

## How to use

1. Open a page with a QR code.
2. Click the extension button (or press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Q</kbd>). The page freezes and darkens.
3. Press in one corner of the code and drag to the opposite corner so the whole code is inside the box.
4. The text is copied. Click **Open** to follow a link, or **Again** to select another code.
5. Press <kbd>Esc</kbd> to cancel.

To change the shortcut, open `chrome://extensions/shortcuts`.

## Limitations

- Scanning may not work on the browser's own pages (`chrome://`, `edge://`) and in the extension stores.
- For files on your computer (`file://`), **Allow access to file URLs** must be on in the extension's details. If it is off, the extension shows what to click.
- Very small or blurry codes may not be read — zoom the page in and try again.

## Permissions

| Permission | Why |
|---|---|
| `activeTab` | Takes a screenshot of the current tab only after you start a scan. |
| `scripting` | Shows the selection box and result card on the page. |
| `contextMenus` | Adds «Сканувати QR-код» to the right-click menu. |

## Files

```
manifest.json   extension settings
background.js   starts a scan: button, shortcut, right-click menu
content.js      selection box, decoding, result card
scan.html       separate tab: used when the page itself cannot be overlaid
jsQR.js         QR decoder (jsQR 1.4.0, Apache-2.0)
icons/          extension icons
```

## Related

- [QR Scanner website](https://whyuxavier.github.io/qr-scanner/) — scans codes with a laptop or phone camera.
