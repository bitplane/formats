---
id: zap-font
name: "Zap font"
also_known_as: ["ZapFont", "ZapRedraw UCS font", "ZRUF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Dominic Symes"]
first_released: ">=1994"
date_basis: "sourced limit: copyright of the module that draws the letters"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Zap font

Dot fonts with letters of equal width for Zap, a text editor for Acorn's RISC OS. There are two kinds of files: the first for up to 256 letters, the other for Unicode.

## How to recognise it

The first kind begins with `ZapFont` and a carriage return, `0D`. The second begins with `ZRUF`. On RISC OS both have the file type `FFD`, plain data.

## Versions and variants

| Kind | What it holds |
|---|---|
| `ZapFont` | up to 256 characters |
| `ZRUF` (ZapRedraw UCS Font) | Unicode, in groups of 256 |
| `ZFLK` | no font, only the path of another font file: `ZFLK`, a new line, the path and a zero byte |

## What opens it

| Program | What it does |
|---|---|
| Zap (RISC OS) | uses them |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/zapfont.py) (Python) | reads and writes both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Zap: `!ReadMe` of the fonts](https://github.com/jaylett/zap/blob/61a16b1a224cf2e1092f4979182ad19abfc04fc0/dists/fonts/!ZapFonts/Fonts/!ReadMe,fff), the maker's description of all three files
- [Zap: documentation of ZapRedraw](https://github.com/jaylett/zap/blob/61a16b1a224cf2e1092f4979182ad19abfc04fc0/dists/fonts/!ZapFonts/Docs/Redraw,fff), with the order of the pixels
- [monobit: `zapfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/zapfont.py) and [`zapredraw.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/riscos/zapredraw.py), sources of readers

## Samples

- [Zap's fonts](https://github.com/jaylett/zap/blob/61a16b1a224cf2e1092f4979182ad19abfc04fc0/dists/fonts/!ZapFonts/Fonts/!ReadMe,fff) are in its source

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the maker's description. Numbers have 4 bytes, the low one first.

**`ZapFont`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `ZapFont` and `0D` |
| 8 | 4 | width of a character in pixels |
| 12 | 4 | height |
| 16 | 4 | first character code, often 0 or 32 |
| 20 | 4 | last character code plus 1 |
| 24 | 8 | 0 |
| 32 | | characters |

**`ZRUF`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ZRUF` |
| 4 | 4 | 0 |
| 8 | 4 | width of a character in pixels |
| 12 | 4 | height |
| 16 | 4 | size of the list of groups in bytes |
| 20 | 4 | place of a character to show for missing ones, or 0 |
| 24 | 8 | 0 |
| 32 | | list of groups |

Each group in the list has 16 bytes: the code of its first character, a multiple of 256; the number of characters in it; the place of their pictures; and 0. Places count from the start of the file.

A group with fewer than 256 characters begins with a table of 256 bytes. It tells for each code which picture it has, counted from 1, or 0 if it has none. A full group must not have this table.

**Characters.** One bit for each pixel, rows from the top. The lowest bit is the left pixel. A row takes 1 byte for a width up to 8, 2 bytes up to 16, and else as many full 4 bytes as it needs.

## Open questions and notes

- monobit takes rows of whole bytes in all cases, so for widths over 16 it differs from the maker's rule when the width does not fill 4 bytes.
- In the maker's description the reserved fields of `ZRUF` stand at 24 and 32. As the list follows at 32, the second one must be at 28.

## Sources

- Date and developer: [Zap: documentation of ZapRedraw](https://github.com/jaylett/zap/blob/61a16b1a224cf2e1092f4979182ad19abfc04fc0/dists/fonts/!ZapFonts/Docs/Redraw,fff)
- [Zap: `!ReadMe` of the fonts](https://github.com/jaylett/zap/blob/61a16b1a224cf2e1092f4979182ad19abfc04fc0/dists/fonts/!ZapFonts/Fonts/!ReadMe,fff)
- [monobit: `zapfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/zapfont.py)
- [`zapredraw.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/riscos/zapredraw.py)
