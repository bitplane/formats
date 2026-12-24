---
id: beos-bitmap-font
name: "BeOS bitmap font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: ["application/x-vnd.Be-bitmap-font"]
platforms: ["BeOS"]
developers: ["Be"]
first_released: "<=2000"
date_basis: "sourced limit: Hirotsu's description of 6 June 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# BeOS bitmap font

Letters drawn by hand for one size of an outline font. BeOS shows them on the screen instead of the outlines when the text has just this size. They have eight levels of grey.

## How to recognise it

The first four bytes are `7C 42 65 3B`, the text `|Be;`.

## Versions and variants

The header says which kind of pixels the file has. The value 1 stands for black and white, 2 for pictures meant for a television and 3 for grey. monobit reads 3 only.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) (Python) | reads and writes the grey kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Hirotsu, [description of the format, version 0.01](http://www.eonet.ne.jp/~hirotsu/bin/bmf_format.txt) (in Japanese)
- monobit, [`beos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/beos.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BeOS translator bitmap](../b/beos-translator-bitmap.md): pictures of the same system
- [Personal Fonts Maker font](../p/personal-fonts-maker-font.md)

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 4 | size of the file |
| 8 | 2 | length of the family's name |
| 10 | 2 | length of the style's name |
| 12 | 4 | rotation, a decimal number (float) |
| 16 | 4 | shear, float |
| 20 | 4 | size of the table less 1 |
| 24 | 2 | size in points |
| 26 | 1 | kind of pixels |
| 27 | 1 | version |
| 28 | 8 | not used |
| 36 | | the two names, each with a zero byte that its length doesn't count |

**Table.** It follows the names and has 8 bytes for each place:

| Size | Meaning |
|---|---|
| 4 | place of the letter from the start of the file; `FF FF FF FF` = empty |
| 2 | code of the letter in UTF-16 |
| 2 | second half of a code above 65535, otherwise 0 |

The number of places is a power of two. To find a letter, take its code divided by 4, combine it with the code times 8 by exclusive or, add the second half, and keep the bits of the number at offset 20. If another letter is there, go on to the next place, and from the last to the first. monobit leaves a quarter more room than there are letters, and at least four places. Its source says that BeOS refuses the font otherwise.

**Letter:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | two floats: left and right edge of the ink; 1234567 and 1234568 mean "not worked out" |
| 8 | 8 | left, top, right and bottom edge in pixels, 2 bytes each with a sign; y counts downwards from the base line |
| 16 | 8 | two floats: step to the next letter in x and y |
| 24 | | the pixels |

The right and bottom edge belong to the picture, so the width is right less left plus 1. A pixel has 4 bits with a value from 0 to 7, the left one in the higher half of a byte. Every row begins with a new byte. A letter without ink has 0 for left and top and −1 for right and bottom.

## Open questions and notes

- Hirotsu's text takes the size of the table and the kind of pixels for 2-byte numbers and marks some fields as unknown. The names of these fields come from monobit.

## Sources

- [Hirotsu, `bmf_format.txt`](http://www.eonet.ne.jp/~hirotsu/bin/bmf_format.txt)
- [monobit, `beos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/beos.py)
