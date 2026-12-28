---
id: windows-clipboard
name: "Windows clipboard"
also_known_as: ["CLP"]
kinds: ["document, catalogue or container"]
extensions: ["clp"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1990"
date_basis: "sourced limit: Microsoft's reference for Windows 3.0 describes it"
registry_ids:
  just_solve: "Windows clipboard"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["windowsClipboard"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Windows clipboard

What was on the Windows clipboard, saved to a file by the Clipboard Viewer. A file can hold the same thing in several forms at once, for example as a picture, a metafile and text.

## How to recognise it

.clp files begin with a 2-byte signature. Known signatures:
- `0x50 0xc3` (Windows 3.1)
- `0x51 0xc3` (NT)
- `0x52 0xc3` ("BK")

Names other tools give it: `Windows Clipboard`, `deark: clp`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Windows 3.1 | not found | Starts with `50 C3`; names of the forms in 8-bit letters | [ReactOS](https://github.com/reactos/reactos/blob/774f0d695e9ead67b47e749a698947e59402b3cf/base/applications/clipbrd/fileutils.h) |
| Windows NT | not found | Starts with `51 C3`; names in 16-bit letters | as above |
| "BK" | not found | Starts with `52 C3`; built like the NT files | as above |

## What opens it

| Program | What it does |
|---|---|
| deark | turns bitmaps into pictures and takes out metafiles |
| ReactOS Clipboard Viewer | reads and writes |
| XnView | in its list of formats; how much it reads was not found |
| IrfanView, HiJaak Express | old Windows programs that dexvert runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ReactOS: `fileutils.h`](https://github.com/reactos/reactos/blob/774f0d695e9ead67b47e749a698947e59402b3cf/base/applications/clipbrd/fileutils.h) and [`fileutils.c`](https://github.com/reactos/reactos/blob/774f0d695e9ead67b47e749a698947e59402b3cf/base/applications/clipbrd/fileutils.c), the clearest description found
- [Microsoft: Standard clipboard formats](https://learn.microsoft.com/en-us/windows/win32/dataxchg/standard-clipboard-formats), the numbers of the forms
- [Getting an image out of the clipboard without losing the alpha channel](https://stackoverflow.com/questions/998655/how-can-i-get-an-image-out-of-the-clipboard-without-losing-the-alpha-channel-in) (not checked: the site refuses automated readers)
- [Reading a JPEG or PNG from the Windows clipboard in Python](https://stackoverflow.com/questions/7045264/how-do-i-read-a-jpg-or-png-from-the-windows-clipboard-in-python-and-vice-versa) (not checked: the site refuses automated readers)
- [Windows Programmer's Reference](https://archive.org/details/bitsavers_microsoftwgrammersReference1990_37374895) for Windows 3.0, Microsoft, 1990: section 9.4 describes the file
- [Windows 3.0 User's Guide](https://archive.org/details/microsoft-windows-3.0-manual_1990), Microsoft, 1990: names `.clp` as the usual ending

## Samples

- [PGACLP.ZIP](http://cd.textfiles.com/ccbwindows93/VIEWERS/PGACLP.ZIP)
- [dexvert samples: windowsClipboard](https://sembiance.com/fileFormatSamples/image/windowsClipboard/)

## Original software

None recorded yet.

## Related formats

- [Windows DDB](../w/windows-ddb.md), [BMP](../b/bmp.md) and [WMF](../w/windows-metafile.md): the forms a picture can have

## Technical specification

From the source of ReactOS and deark. Numbers have the low byte first.

- Two bytes of signature and the number of forms, 2 bytes.
- A list with one entry for each form: its number (2 bytes in Windows 3.1 files, 4 in the others), the length of its data and its place from the start of the file (4 bytes each), and its name (79 letters, ended by a zero). An entry has 89 bytes in Windows 3.1 files and 172 in the others; there the last 2 bytes are filling.
- The data of each form. Pictures are a [device-dependent bitmap](windows-ddb.md) (form 2; it starts at the 14-byte structure, without the file type before it), a DIB (8 or 17; a [BMP](../b/bmp.md) without its file header) or a [metafile](windows-metafile.md) (3; 8 bytes stand before it, which deark skips). A palette (9) has 4 bytes in front and then 4 for each colour: red, green, blue and one more. deark uses it for the device-dependent bitmaps.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [Windows Programmer's Reference](https://archive.org/details/bitsavers_microsoftwgrammersReference1990_37374895), Microsoft, 1990, section 9.4
- <https://en.wikipedia.org/wiki/Windows_2.0>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_clipboard), CC0
- [deark: `modules/clp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/clp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 477
- [dexvert: `src/format/image/windowsClipboard.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/windowsClipboard.js)
