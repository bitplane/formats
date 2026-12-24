---
id: angelcode-bmfont
name: "AngelCode bitmap font (BMFont)"
also_known_as: ["Bitmap Font Generator", "BMFont", "BMF", "bitmap font descriptor"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt", "xml"]
mime_types: []
platforms: ["Windows", "any"]
developers: ["AngelCode"]
first_released: ""
date_basis: "no source for the first version"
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

# AngelCode bitmap font (BMFont)

A font for games, made from an outline font by the program Bitmap Font Generator. The letters stand on one or more ordinary pictures. The `.fnt` file says where each letter is and how far to move on. Many game engines and tools can read or write it.

## How to recognise it

The binary file starts with `BMF` and a byte with the version. The text file starts with the word `info`, the XML file has a tag `font`.

## Versions and variants

| Kind | Mark |
|---|---|
| Text | a line for each thing: a word and pairs such as `x=12` |
| XML | the same names, as attributes |
| Binary, version 1 | since version 1.8 of the program |
| Binary, version 2 | since 1.9: the outline field in block 1 is new |
| Binary, version 3 | since 1.10: what is in each colour channel; the size of a block no longer counts the size field itself; 4 bytes for a character number |

## What opens it

| Program | What it does |
|---|---|
| [Bitmap Font Generator](https://www.angelcode.com/products/bmfont/) | makes the fonts, by the author of the format |
| [monobit](https://github.com/robhagemans/monobit) | reads and writes text, XML, JSON and binary files |
| [Cyotek.Drawing.BitmapFont](https://github.com/cyotek/Cyotek.Drawing.BitmapFont) | a library for .NET that reads all three kinds, binary only in version 3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- AngelCode: [file format](https://www.angelcode.com/products/bmfont/doc/file_format.html)

## Samples

None recorded yet.

## Original software

[Bitmap Font Generator](https://www.angelcode.com/products/bmfont/) by AngelCode.

## Related formats

None known.

## Technical specification

From AngelCode's description of version 3. Numbers have the low byte first.

After `BMF` and the version come blocks: 1 byte for the kind, 4 bytes for the size of what follows, then the content.

**Block 1, about the font:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the font, with sign |
| 2 | 1 | flags: smooth, Unicode, italic, bold, fixed height |
| 3 | 1 | character set, if it isn't Unicode |
| 4 | 2 | stretched height, in per cent |
| 6 | 1 | how many samples were taken for smoothing |
| 7 | 4 × 1 | space inside the box of a letter: up, right, down, left |
| 11 | 2 × 1 | space between letters: across, down |
| 13 | 1 | width of the outline |
| 14 | | name of the font, ended by 0 |

**Block 2, common values:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | distance from line to line |
| 2 | 2 | from the top of the line to the base line |
| 4 | 2 × 2 | width and height of the pictures |
| 8 | 2 | number of pictures |
| 10 | 1 | flag: letters are packed into single channels |
| 11 | 4 × 1 | what alpha, red, green and blue hold: 0 the letter, 1 its outline, 2 both, 3 always zero, 4 always one |

**Block 3:** the names of the pictures, each ended by 0. All names have the same length.

**Block 4:** 20 bytes for each character:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | character |
| 4 | 2 × 2 | x and y of its top left corner in the picture |
| 8 | 2 × 2 | width and height |
| 12 | 2 × 2 | x and y offset when drawing, with sign |
| 16 | 2 | how far to move on, with sign |
| 18 | 1 | number of the picture, from 0 |
| 19 | 1 | channels, added up: 1 blue, 2 green, 4 red, 8 alpha; 15 for all |

**Block 5**, only if needed: 10 bytes for each pair of characters that sits closer or wider: first character (4), second (4), and how much to move the second one (2, with sign).

The number of entries in blocks 4 and 5 follows from the size of the block.

**Text and XML** have the same fields by name: `info`, `common`, `page`, `char` and `kerning`. In a text file, `chars` and `kernings` lines give the number of lines that follow.

If a channel holds letter and outline together, monobit takes values above 127 as the letter and the lower ones as the outline.

## Open questions and notes

- The readers don't agree on the flags in block 1. AngelCode's text calls smooth "bit 0" and bold "bit 3". monobit takes bit 0 as the lowest bit, with the value 1. Cyotek's library takes it as the highest, 128 for smooth and 16 for bold. No file was opened to settle it.
- The game Thimbleweed Park has fonts of this kind as text, in ScummVM's reader for it. Its other fonts are sprite sheets whose pictures are named by character number.

## Sources

- [`bmfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/image/bmfont.py)
- [`BitmapFont.cs`](https://github.com/cyotek/Cyotek.Drawing.BitmapFont/blob/38a3b4bb255effa3007e90b562055ce703a383ac/src/BitmapFont.cs)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/twp/font.cpp)
- [file format](https://www.angelcode.com/products/bmfont/doc/file_format.html)
