---
id: cur
name: "CUR"
also_known_as: ["Windows cursor"]
kinds: ["icon or cursor"]
extensions: ["cur"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "CUR"
  pronom: ["fmt/385"]
  wikidata: []
  loc: []
  dexvert: ["cur"]
opened_by: "library"
status: researched
needs: []
---

# CUR

Mouse pointers for Microsoft Windows. One file can hold the same pointer in several sizes.

## How to recognise it

Files begin with bytes `00 00 02 00`.

Names other tools give it: `MS Windows cursor resource`, `Microsoft Windows Cursor`, `Windows Cursor shape`, `deark: ico (Windows Cursor)`, `deark: win1ico (Windows 1.0 cursor)`, `Windows Cursor Image :cur:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Windows 1 and 2 | not found | One picture, without a list; see [Windows 1.0 cursor](../w/windows-1-0-cursor.md) | [Wikipedia](https://en.wikipedia.org/wiki/ICO_(file_format)) |
| Windows 3.0 and later | 22 May 1990 | A list of pictures in front | as above, [fmt/385](https://pronom.nationalarchives.gov.uk/fmt/385) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads and writes |
| deark | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| GIMP | separate converter |
| ImageMagick (via dexvert) | separate converter |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [icoutils](http://www.nongnu.org/icoutils/) (icotool)

## Documentation

- [Wikipedia: ICO](https://en.wikipedia.org/wiki/ICO_(file_format)), which also covers CUR
- [PRONOM: fmt/385](https://pronom.nationalarchives.gov.uk/fmt/385)

## Samples

- <http://cd.textfiles.com/desktopworks/MOUSEPNT/>
- [dexvert samples: cur](https://sembiance.com/fileFormatSamples/image/cur/)

## Original software

- [Windows 3.0 SDK](https://archive.org/details/win30sdk): 1 June 1990; `disk1/RESTOOLS/SDKPAINT.EXE` is the program that draws cursors, and `disk5/CURSOR/BULLSEYE.CUR` (326 bytes) is an example
- [Windows 3.0 SDK, disk images](https://archive.org/details/microsoft-windows-3.0-sdk-1990-3.5-720k): 1990

None of them was opened for this page.

## Related formats

- [ICO](../i/ico.md): almost the same format, for icons
- [Windows animated cursor](../w/windows-animated-cursor.md): holds a row of CUR pictures
- [Windows 1.0 cursor](../w/windows-1-0-cursor.md): the older layout

## Technical specification

The file has 6 bytes of header, 16 bytes for each picture in the list, and then the pictures, as [BMP](../b/bmp.md) without the file header or as [PNG](../p/png.md). It differs from [ICO](../i/ico.md) only in the third byte, which is 2 instead of 1, and in the list: there each entry has the hot spot, the point of the picture that the user points with.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: ICO](https://en.wikipedia.org/wiki/ICO_(file_format)) and [Windows 3.0](https://en.wikipedia.org/wiki/Windows_3.0) (this layout came with Windows 3.0, 22 May 1990)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CUR), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 815
- [dexvert: `src/format/image/cur.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cur.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 478
