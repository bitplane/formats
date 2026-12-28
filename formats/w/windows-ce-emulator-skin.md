---
id: windows-ce-emulator-skin
name: "Windows CE Emulator skin"
also_known_as: ["Device Emulator skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["xml", "bmp", "png"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=2004"
date_basis: "sourced limit: the date given at the Internet Archive for the emulator of Windows CE 5.0, 27 August 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "date"]
---

# Windows CE Emulator skin

The look of the emulated device in Microsoft's emulators for Windows CE and Windows Mobile: an XML file and up to three pictures of the device. One of the pictures marks the buttons with colours.

## How to recognise it

An XML file whose outer element is `<skin>`, with one `<view>` in it that has settings such as `normalImage` and `displayPosX`.

## Versions and variants

- Windows CE 5.0: the pictures are BMP files.
- Visual Studio 2008: they can be PNG files as well, and a button can have the settings `KeyEvent` and `Comment`, which the form designer uses.

## What opens it

| Program | What it does |
|---|---|
| Emulator of Windows CE 5.0; Device Emulator; Visual Studio 2008 | use the skins |
| Any BMP or PNG reader | opens the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Windows CE 5.0: [Emulator Skin Files](https://learn.microsoft.com/en-us/previous-versions/windows/embedded/ms905128(v=msdn.10)) and [Emulator Skin XML Schema](https://learn.microsoft.com/en-us/previous-versions/windows/embedded/ms905130(v=msdn.10)).
- Visual Studio 2008: [Device Emulator Skin XML Schema Reference](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2008/aa188144(v=vs.90)), [Skin Definition File Details](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2008/ms228937(v=vs.90)) and [an example](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2008/ms228838(v=vs.90)).

## Samples

None recorded yet.

## Original software

Skins came with Platform Manager for Windows CE, in `Sdk\Wce500\Samples\Emulator_skins`, and with Visual Studio, in `SmartDevices\Skins`.

- [Emulator of Windows CE 5.0](https://archive.org/details/win-ce-5-emulator) (August 2004)
- [the same, for installing without a network](https://archive.org/details/windows-ce-5.0-emulator-offline-install)
- [Emulator of Windows CE .NET 4.2](https://archive.org/details/microsoft-windows-ce.-net-4.2-device-emulator) (2003)
- [Emulator of Windows CE 6](https://archive.org/details/win-ce-6-emulator_202110)

None of them was opened for this page. Whether 4.2 already had such skins isn't known.

## Related formats

None known.

## Technical specification

All files of a skin lie in one folder.

| Setting of `<view>` | Meaning |
|---|---|
| `titleBar` | title of the window |
| `normalImage` | picture of the device. It must be there, and gives the window its size |
| `downImage` | the same with all buttons pressed |
| `mappingImage` | the same with each button filled with one colour |
| `displayPosX`, `displayPosY` | place of the screen in the picture |
| `displayWidth` | width of the screen: 80 to 1024, divisible by 8 |
| `displayHeight` | height of the screen: 64 to 768 |
| `displayDepth` | bits for each pixel of the screen: 8, 16 or 32 |

Each `<button>` in it describes one button.

| Setting of `<button>` | Meaning |
|---|---|
| `mappingColor` | its colour in `mappingImage`, as `0x` and six hexadecimal digits: red, green, blue |
| `toolTip` | text shown under the mouse pointer |
| `onClick` | keys to send when it is pressed |
| `onPressAndHold` | keys to send again and again while it is held |

A pixel of `mappingImage` with the colour of a button belongs to that button. While the button is pressed, those pixels are taken from `downImage`.

Keys are names such as `Key_A`, or the numbers of a keyboard. `DOWN:` holds the next key down, `UP:` lets it go, and `SHUTDOWN` asks whether to close the emulator.

## Open questions and notes

None recorded yet.

## Sources

- The date: [Emulator of Windows CE 5.0](https://archive.org/details/win-ce-5-emulator)
- [Emulator Skin Files (Windows CE 5.0)](https://learn.microsoft.com/en-us/previous-versions/windows/embedded/ms905128(v=msdn.10))
- [Emulator Skin XML Schema (Windows CE 5.0)](https://learn.microsoft.com/en-us/previous-versions/windows/embedded/ms905130(v=msdn.10))
- [Emulator Skin Samples (Windows CE 5.0)](https://learn.microsoft.com/en-us/previous-versions/windows/embedded/ms905129(v=msdn.10))
- [Device Emulator Skin XML Schema Reference](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2008/aa188144(v=vs.90))
- [Skin Definition File Details (Devices)](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2008/ms228937(v=vs.90))
- [Skin Definition File Example (Devices)](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2008/ms228838(v=vs.90))
