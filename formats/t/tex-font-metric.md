---
id: tex-font-metric
name: "TeX font metric (TFM)"
also_known_as: ["TFM"]
kinds: ["vector"]
extensions: ["tfm"]
mime_types: []
platforms: []
developers: ["Donald Knuth"]
first_released: "<=1982"
date_basis: "sourced limit: the first version of the program that defines it"
registry_ids:
  just_solve: "TeX Font Metrics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# TeX font metric (TFM)

Measures of a font for TeX, the typesetting system: widths, heights, distances between pairs and ligatures. There are no shapes in it. They are in another file with the same name, such as a [PK bitmap font (TeX)](../p/pk-bitmap-font.md).

## How to recognise it

No mark. The first two bytes, high one first, are the length of the file divided by 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TFtoPL](https://mirrors.ctan.org/systems/knuth/dist/texware/tftopl.web) | turns it into text; it is a part of TeX systems |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/metafont/tfm.py) (Python) | takes widths and kerning from it when it reads a dot font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TFtoPL](https://mirrors.ctan.org/systems/knuth/dist/texware/tftopl.web), a program by Donald Knuth, after an older one by Leo Guibas, that is also the definition of the format
- [monobit: `tfm.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/metafont/tfm.py), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [METAFONT generic font (GF)](../m/metafont-gf.md), [PK bitmap font (TeX)](../p/pk-bitmap-font.md), [TeX PXL font](../t/tex-pxl-font.md): the shapes
- [TeX virtual font (VF)](../t/tex-virtual-font.md): a font made of others

## Technical specification

From TFtoPL. The high byte comes first. The file is counted in words of 4 bytes.

**Start.** Twelve numbers of 2 bytes: length of the file, length of the header, first character, last character, and the lengths of the tables for widths, heights, depths, italic corrections, ligatures and kerning, kerns, extensible characters, and parameters. The parts follow in this order: header, characters, and these eight tables.

Almost all measures are signed numbers × 2^20, in units of the design size.

**Header.** Word 0 is a checksum, word 1 the design size in points × 2^20. If there are more: 40 bytes with the name of the character set, 20 bytes with the family, and a word with other marks. Both texts begin with a byte for their length.

**Characters**, one word each:

| Bits | Meaning |
|---|---|
| 8 | place in the table of widths. 0 if the character is missing |
| 4 | place in the heights |
| 4 | place in the depths |
| 6 | place in the italic corrections |
| 2 | kind: 0 nothing more, 1 has ligatures or kerning, 2 has a larger form, 3 is made of pieces |
| 8 | for 1 the first step in the table of ligatures, for 2 the larger character, for 3 the entry in the table of extensible characters |

**Ligatures and kerning.** A step has 4 bytes: how many steps to skip, or 128 and more for the last one; the next character; the kind; and a value. If the kind is 128 or more, the distance is entry 256 × (kind − 128) + value of the table of kerns. Otherwise the value is the character to put in.

**Extensible characters.** Four characters: top, middle, bottom, and the piece that is repeated.

**Parameters:** slant, space between words, how far it can stretch and shrink, height of small letters, width of an em, extra space after a sentence. Fonts for mathematics have more.

## Open questions and notes

None recorded yet.

## Sources

- [TFtoPL](https://mirrors.ctan.org/systems/knuth/dist/texware/tftopl.web)
- [monobit: `tfm.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/metafont/tfm.py)
