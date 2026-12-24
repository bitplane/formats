---
id: windows-1-0-icon
name: "Windows 1.0 Icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ico"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1985"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: "Windows 1.0 Icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Windows 1.0 Icon

Black-and-white icons for Windows 1 and 2. They have little in common with the [ICO](../i/ico.md) files of Windows 3 and later.

## How to recognise it

Files start with `01 00`, `01 01` or `01 02`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | turns the icon into a picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- Samples can be found in the Windows 2.x DDK, or generated with the Windows 1.x / 2.x icon editor ICONEDIT.

## Original software

None recorded yet.

## Related formats

- [Windows 1.0 Cursor](../w/windows-1-0-cursor.md)
- [ICO](../i/ico.md)

## Technical specification

What the ArchiveTeam wiki says:

### Format

Files begin with a little-endian word, which is one of:

| Value | Meaning |
|---|---|
| 0001 | Device-Independent Format |
| 0101 | Device-Dependent Format |
| 0201 | Both formats |

This is followed by a 12-byte header describing the icon bitmap:

| Offset | Type | Meaning |
|---|---|---|
| 0000 | DWORD | Not used (corresponds to hot spot X/Y in the [Windows_1.0_Cursor](https://fileformats.archiveteam.org/wiki/Windows_1.0_Cursor) format). |
| 0004 | WORD | Width of bitmap in pixels |
| 0006 | WORD | Height of bitmap in pixels |
| 0008 | WORD | Width of bitmap in bytes |
| 000A | WORD | Not used (corresponds to cursor color in the [Windows_1.0_Cursor](https://fileformats.archiveteam.org/wiki/Windows_1.0_Cursor) format). |

Two bitmaps come after the header, each `csHeight` * `csWidthBytes` bytes long. The first bitmap is ANDed with the screen pattern; then the second is [XORed](https://fileformats.archiveteam.org/wiki/Exclusive_Or) on top of it.

Both have 1 bit per pixel, the top row first and the highest bit of a byte on the left. The first bitmap has 1 where the screen shows through, the second 0 for black and 1 for white; 1 in both inverts the screen. A row is filled up to a multiple of 2 bytes, and the header has the number of bytes. The first header starts at byte 2 of the file ([deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/ico.c)).

A file in 'device independent' format is stored at double its eventual size (so a 32×32 icon would be saved as a 64×64 bitmap). A file in 'Both formats' format contains the header and bitmaps for the 'device-independent' version of the bitmap, followed by the header and bitmaps for the 'device-dependent' version.

## Open questions and notes

- The date is a limit: Windows 1.0 came out on 20 November 1985.

## Sources

- Date: <https://en.wikipedia.org/wiki/Windows_1.0>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_1.0_Icon), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [deark: `modules/ico.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/ico.c)
