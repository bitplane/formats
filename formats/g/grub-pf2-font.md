---
id: grub-pf2-font
name: "GRUB PF2 font"
also_known_as: ["PFF2", "PUPA Font Format 2"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pf2"]
mime_types: []
platforms: ["Linux", "Unix", "PC firmware"]
developers: ["Colin D. Bennett", "GNU GRUB"]
first_released: "2009"
date_basis: "sourced"
registry_ids:
  just_solve: "PFF2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grub2PFF2"]
opened_by: "open tool"
status: researched
needs: []
---

# GRUB PF2 font

Bitmap fonts for the start menu of the boot loader GNU GRUB 2. Each character has a size of its own, and characters are found by their Unicode number.

## How to recognise it

The file begins with `FILE`, `00 00 00 04`, `PFF2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GNU GRUB](https://www.gnu.org/software/grub/) | shows text with these fonts; its tool grub-mkfont makes them |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/pff2.py) (Python) | reads and writes them |
| [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pff2.c) | turns them into pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Colin D. Bennett: A New Font Format for GRUB](http://grub.gibibit.com/New_font_format), the specification, 8 January 2009
- [Just Solve the File Format Problem: PFF2](http://fileformats.archiveteam.org/wiki/PFF2)
- [Kaitai Struct: `grub2_font.ksy`](https://github.com/kaitai-io/kaitai_struct_formats/blob/41667e5bf0ba10a454e20f2f059aa1750f4c9a7f/font/grub2_font.ksy)
- [monobit: `pff2.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/pff2.py), source of a reader

## Samples

None recorded yet.

## Original software

- [GNU GRUB](https://www.gnu.org/software/grub/) (free software)

## Related formats

- [GRUB theme](../g/grub-theme.md), which names these fonts

## Technical specification

From the specification, checked against monobit. Numbers have the high byte first.

**Sections.** The file is a row of sections: a name of four letters, a size of four bytes, then the data.

| Name | Data |
|---|---|
| `FILE` | `PFF2`. Always the first |
| `NAME` | full name, such as "Helvetica Bold Italic 14". Texts end with a zero byte |
| `FAMI` | family |
| `WEIG` | `bold` or `normal` |
| `SLAN` | `italic` or `normal` |
| `PTSZ` | size in points, 2 bytes |
| `MAXW`, `MAXH` | greatest width and height in pixels, 2 bytes each |
| `ASCE`, `DESC` | height above and below the base line in pixels, 2 bytes each |
| `CHIX` | list of the characters |
| `DATA` | the characters, up to the end of the file. Its size is `FF FF FF FF` |

**`CHIX`** has 9 bytes for each character: Unicode number (4), flags (1), and the offset of the character from the start of the file (4). The low three bits of the flags are 0 for a character that is not packed. The value 1 was kept for packing, which the specification calls not yet done.

**A character:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width of the picture |
| 2 | 2 | height |
| 4 | 2 | how far to move it sideways, signed |
| 6 | 2 | how far to move it up from the base line, signed |
| 8 | 2 | distance to the next character, signed |
| 10 | | pixels, one bit each |

**Pixels.** Row by row from the top, the highest bit first, 1 for ink. A row does not begin at a new byte: the bits of all rows follow each other. Only the last byte is filled up with zeros.

## Open questions and notes

- The specification says that `CHIX` begins with its own size. This is the size after the name of the section. There is no second one.

## Sources

- [Colin D. Bennett: A New Font Format for GRUB](http://grub.gibibit.com/New_font_format)
- [Just Solve the File Format Problem: PFF2](http://fileformats.archiveteam.org/wiki/PFF2)
- [Kaitai Struct: `grub2_font.ksy`](https://github.com/kaitai-io/kaitai_struct_formats/blob/41667e5bf0ba10a454e20f2f059aa1750f4c9a7f/font/grub2_font.ksy)
- [monobit: `pff2.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/pff2.py)
