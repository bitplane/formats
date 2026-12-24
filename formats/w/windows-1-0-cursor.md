---
id: windows-1-0-cursor
name: "Windows 1.0 Cursor"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["cur"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1985"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: "Windows 1.0 Cursor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Windows 1.0 Cursor

Mouse pointers for Windows 1 and 2. They have little in common with the [CUR](../c/cur.md) files of Windows 3 and later.

## How to recognise it

Files start with `03 00`, `03 01` or `03 02`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | turns the pointer into a picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- Samples can be found in the Windows 2.x DDK, or generated with the Windows 1.x / 2.x icon editor ICONEDIT.

## Original software

None recorded yet.

## Related formats

- [CUR](../c/cur.md)
- [Windows 1.0 Icon](../w/windows-1-0-icon.md)

## Technical specification

What the ArchiveTeam wiki says:

### Format

Files begin with a little-endian word, which is one of:

| Value | Meaning |
|---|---|
| 0003 | Device-Independent Format |
| 0103 | Device-Dependent Format |
| 0203 | Both formats |

This is followed by a 12-byte header describing the cursor bitmap:

| Offset | Type | Meaning |
|---|---|---|
| 0000 | WORD | csHotX, X-coordinate of hot spot |
| 0002 | WORD | csHotY, Y-coordinate of hot spot |
| 0004 | WORD | csWidth, width of bitmap in pixels |
| 0006 | WORD | csHeight, height of bitmap in pixels |
| 0008 | WORD | csWidthBytes, width of bitmap in bytes |
| 000A | WORD | csColor, cursor color |

Two bitmaps come after the header, each `csHeight` * `csWidthBytes` bytes long. The first bitmap is ANDed with the screen pattern; then the second is [XORed](https://fileformats.archiveteam.org/wiki/Exclusive_Or) on top of it.

Both have 1 bit per pixel, the top row first and the highest bit of a byte on the left. The first bitmap has 1 where the screen shows through, the second 0 for black and 1 for white; 1 in both inverts the screen. A row is filled up to a multiple of 2 bytes, and the header has the number of bytes. The first header starts at byte 2 of the file ([deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/ico.c)).

If the file is in 'Both formats' format, the cursor header and bitmaps will then be repeated.

## Open questions and notes

- The date is a limit: Windows 1.0 came out on 20 November 1985.

## Sources

- Date: <https://en.wikipedia.org/wiki/Windows_1.0>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_1.0_Cursor), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [deark: `modules/ico.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/ico.c)
