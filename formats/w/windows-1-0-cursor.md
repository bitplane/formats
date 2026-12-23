---
id: windows-1-0-cursor
name: "Windows 1.0 Cursor"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["cur"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Windows 1.0 Cursor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Windows 1.0 Cursor

The Windows 1.x variant of the CUR format is used in Microsoft Windows versions 1 and 2 to define mouse pointer shapes. It has little in common with the [CUR](../c/cur.md) format used by Windows 3 and above.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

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

Not written yet.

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

If the file is in 'Both formats' format, the cursor header and bitmaps will then be repeated.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Windows_1.0>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_1.0_Cursor), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
