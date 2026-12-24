---
id: bits-n-picas-font
name: "Bits'N'Picas font (KBITS, KBITX)"
also_known_as: ["KBITS", "KBITX"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["kbits", "kbitx"]
mime_types: []
platforms: ["cross-platform"]
developers: ["Kreative Korp"]
first_released: "<=2022"
date_basis: "sourced limit: the reader for the second version"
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

# Bits'N'Picas font (KBITS, KBITX)

The own formats of Bits'N'Picas, a program that makes bitmap fonts and changes them from one format to another. Version 1 is binary, version 2 is XML. Both can hold any Unicode character.

## How to recognise it

| Kind | Start |
|---|---|
| KBITS | `KBnPbits`, then `00 00 00 01` |
| KBITX | XML text; the outermost element is `kbits` |

## Versions and variants

| | KBITS | KBITX |
|---|---|---|
| Used by | Bits'N'Picas 1 | Bits'N'Picas 2 |
| Pixels | one byte each | one byte each, packed, as text |
| Characters without a code | no | yes, by name |
| Changes for pairs of letters | no | yes |

## What opens it

| Program | What it does |
|---|---|
| [Bits'N'Picas](https://github.com/kreativekorp/bitsnpicas) | reads and writes both |
| [kbitfont](https://github.com/TakWolf/kbitfont-python) | reads and writes both, for Python programs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Bits'N'Picas, [`KbitsBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/KbitsBitmapFontImporter.java), [`KbitxBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/KbitxBitmapFontImporter.java), [`kbitx.dtd`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/kbitx.dtd) and [`WIBInputStream.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/WIBInputStream.java)

## Samples

- [Fonts in the Bits'N'Picas repository](https://github.com/kreativekorp/bitsnpicas/tree/21622abd6d6f4617cec528fd8a8126180219c325/fonts) (KBITS)

## Original software

None recorded yet.

## Related formats

- [U8/M font](../u/u8m-font.md) and [Sabriel Bitmap Font (SBF)](../s/sabriel-bitmap-font.md): the program reads and writes these too
- [yaff](../y/yaff-font.md)

## Technical specification

**KBITS.** All numbers have 4 bytes, high byte first, and a sign.

| Offset | Meaning |
|---|---|
| 0 | `KBnPbits` (8 bytes) |
| 8 | version, 1 |
| 12 | height of the typeface above the baseline |
| 16 | depth below it |
| 20 | height of a line above the baseline |
| 24 | depth below it |
| 28 | gap between lines |
| 32 | height of the small x |

Blocks follow, each with 4 letters in front:

- `name`: version 1, kind of name (the numbers TrueType fonts use, 1 for the family), length of the text (2 bytes), text in UTF-8.
- `char`: version 1, Unicode character, step to the next character, left edge from the origin, top edge above the baseline, number of rows. For each row there is the number of pixels and then one byte for each pixel.
- `fin.`: the end.

A byte of 0 is paper and `FF` is ink.

**KBITX.** The element `kbits` holds these, in this order:

| Element | Values |
|---|---|
| `prop` | `id` and `value`: `emAscent`, `emDescent`, `lineAscent`, `lineDescent`, `lineGap`, `xHeight`, `capHeight`, `newGlyphWidth` |
| `name` | `id`, `value`: as in the block `name` |
| `g` | a character. `u` Unicode character, `n` name, `x` left edge, `y` top edge above the baseline, `w` step to the next character, `d` the picture |
| `k` | change for a pair. `lu` or `ln` left character, `ru` or `rn` right character, `o` pixels to add |
| `feat`, `puaa` | text for font features, and facts about private characters |

The picture `d` is Base64 text. Unpacked it begins with height and width. Both are numbers of variable length: 7 bits in each byte, lowest first, and the high bit says that more follow. An empty `d` is a character without pixels.

Then come the pixels, one byte each, packed. A control byte says what to do:

| Bits | Meaning |
|---|---|
| 0–4 | count |
| 5 | set: the count is 32 times as large |
| 6–7 | 0: that many bytes `00`. 1: that many bytes `FF`. 2: repeat the next byte that many times. 3: copy that many bytes |

The rows follow each other from the top down, and a run can go on into the next row.

## Open questions and notes

- A second reader, [kbitfont](https://github.com/TakWolf/kbitfont-python/blob/7036e3b795250f2a8a44582f02eef0f9a4bbe811/src/kbitfont/font.py) for Python, agrees with the program about both formats.

## Sources

- Date: `KbitxBitmapFontImporter.java` came into the repository in July 2022. The date of version 1 was not looked for
- [`KbitsBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/KbitsBitmapFontImporter.java)
- [`KbitxBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/KbitxBitmapFontImporter.java)
- [`kbitx.dtd`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/kbitx.dtd)
- [`WIBInputStream.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/WIBInputStream.java)
