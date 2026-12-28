---
id: polyprint-font
name: "PolyPrint font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Amstrad PCW"]
developers: ["Arcom Software"]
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
needs: ["date", "original software", "specification"]
---

# PolyPrint font

The fonts of PolyPrint, a program that printed a text on a dot-matrix printer in better letters than its own. It was sold by New Star Software. The pixels are stored the way an Epson printer wants them: in columns, and in two passes. Between the passes the paper moves up by half a dot.

## How to recognise it

There is no signature. The first two bytes are usually the number in the name of the file: 102 in `102.FNT`. The third byte is `19`, and the name follows. A file has 12,224 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [John Elliott: Polyprint](https://www.seasip.info/Unix/PSF/Amstrad/PolyPrint/index.html)
- monobit, [`polyprint.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/polyprint.py)

## Samples

- [PolyPrint fonts at Seasip](https://www.seasip.info/Unix/PSF/Amstrad/PolyPrint/): files such as [`002.fnt`](https://www.seasip.info/Unix/PSF/Amstrad/PolyPrint/002.fnt) and [`006.fnt`](https://www.seasip.info/Unix/PSF/Amstrad/PolyPrint/006.fnt)

## Original software

Not found. The titles on archive.org have no copy of PolyPrint.

## Related formats

- [BSD vfont](../b/bsd-vfont.md): John Elliott has changed these fonts into it

## Technical specification

Numbers of two bytes have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the font |
| 2 | 1 | 25, length of the name |
| 3 | 25 | name, filled up with spaces |
| 28 | 9 | not known |
| 37 | 91 | left over from the computer's memory |
| 128 | 144 × 84 | the characters 32 to 175 |

**Character, 84 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | left margin plus 1 |
| 1 | 20 | upper half, first pass |
| 21 | 1 | width of the picture |
| 22 | 20 | upper half, second pass |
| 42 | 1 | right margin |
| 43 | 20 | lower half, first pass |
| 63 | 1 | not known |
| 64 | 20 | lower half, second pass |

Each byte is a column of 8 dots with the highest bit at the top, and 1 is ink. The first pass has the rows 0, 2, 4 and so on, the second the rows 1, 3, 5. So a half is 20 pixels wide and 16 high, and the whole picture is 20 × 32. monobit moves the picture to the left by the left margin. It makes the step to the next character one more than the width and the right margin together.

Characters up to 168 are those of code page 437. After that there are differences: some come from code page 865, such as the currency sign.

## Open questions and notes

- monobit takes byte 29 as a sign for large letters: if bit 5 is set, a line is 36 rows high, else 18. It calls this a guess.

## Sources

- Date: no source
- monobit's reader names John Elliott's page as its source
- [John Elliott: Polyprint](https://www.seasip.info/Unix/PSF/Amstrad/PolyPrint/index.html)
- [`polyprint.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/polyprint.py)
