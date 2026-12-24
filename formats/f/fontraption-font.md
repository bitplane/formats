---
id: fontraption-font
name: "Fontraption font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["com"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["VileR"]
first_released: ""
date_basis: "no source"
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

# Fontraption font

A screen font for DOS inside a small program that loads it. Fontraption is an editor for VGA text fonts by VileR. It can save a font as plain data, as a BMP or XBIN file, or as a `.com` program, and this page is about the last kind.

## How to recognise it

A plain loader begins with `VILE` and a byte `1A`. The kind that stays in memory begins with `E9` and has `VILE` and `1A` at offset 40.

## Versions and variants

| Kind | What it does |
|---|---|
| plain | sets the font once |
| TSR | stays in memory and sets the font again when the screen changes to a text mode |

## What opens it

| Program | What it does |
|---|---|
| DOS with a VGA card | starting the file loads the font |
| [Fontraption](https://github.com/viler-int10h/Fontraption/blob/d863dc4ca66e2abcb182a584ccf962886c2ad5f1/README.md) (DOS) | makes and edits it |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py) (Python) | reads both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fontraption: `FORMATS.inc`](https://github.com/viler-int10h/Fontraption/blob/d863dc4ca66e2abcb182a584ccf962886c2ad5f1/FORMATS.inc), the author's own list of the bytes in both kinds
- [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py), source of a reader

## Samples

None recorded yet.

## Original software

- [Fontraption](https://github.com/viler-int10h/Fontraption/blob/d863dc4ca66e2abcb182a584ccf962886c2ad5f1/README.md), with source

## Related formats

- [XBIN](../x/xbin.md): another file that the program writes
- [Font Mania font](../f/font-mania-font.md), [FONTEDIT font](../f/fontedit-font.md): older fonts of the same kind

## Technical specification

From the author's file and the source of monobit.

| | Plain | TSR |
|---|---|---|
| `VILE`, `1A` | 0 | 40 (28 hex) |
| for which text modes it works | | 45 for modes 0 and 1, 47 for modes 2 and 3 |
| height of the characters, one byte, at most 32 | 21 | 93 |
| start of the font | 25 | 99 |

There are 256 characters, each 8 pixels wide, with one byte for each row from the top. The highest bit is the left pixel. In the TSR kind more of the program follows the font. The two bytes at offset 1, low byte first, are 99 plus the size of the font.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Fontraption: `README.md`](https://github.com/viler-int10h/Fontraption/blob/d863dc4ca66e2abcb182a584ccf962886c2ad5f1/README.md): what the editor does
- [Fontraption: `FORMATS.inc`](https://github.com/viler-int10h/Fontraption/blob/d863dc4ca66e2abcb182a584ccf962886c2ad5f1/FORMATS.inc)
- [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py)
