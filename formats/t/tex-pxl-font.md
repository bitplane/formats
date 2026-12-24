---
id: tex-pxl-font
name: "TeX PXL font"
also_known_as: ["pixel file", "PXL Matrix Format"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pxl"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "samples"]
---

# TeX PXL font

Dot fonts for printing with TeX, the typesetting system. They come from METAFONT, the program that TeX's fonts were made with. The letters are not packed, as they are in the formats GF and PK.

## How to recognise it

The file begins and ends with the same number of four bytes: `00 00 03 E9` (1001) or `00 00 03 EA` (1002). The ending is `.pxl`, or a magnification and `pxl`, such as `.1500pxl`.

## Versions and variants

| Number | What is different |
|---|---|
| 1001 | rows are filled up to 4 bytes |
| 1002 | rows are filled up to whole bytes, and places count bytes |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/metafont/pxl.py) (Python) | reads both kinds, also with a TFM file for the widths |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [David Fuchs: The format of PXL files](https://tug.org/TUGboat/tb02-3/tb04fuchspxl.pdf), TUGboat (not checked: the site refuses automated readers)
- [monobit: `pxl.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/metafont/pxl.py), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [METAFONT generic font (GF)](../m/metafont-gf.md) and [PK bitmap font (TeX)](../p/pk-bitmap-font.md): packed formats that do the same job

## Technical specification

From the source of monobit. Numbers have the high byte first.

| Place | Size | Meaning |
|---|---|---|
| start | 4 | 1001 or 1002 |
| 4 | | pictures of the characters |
| 2,068 bytes before the end | 2,048 | list of 128 characters, 16 bytes each |
| 20 before the end | 4 | checksum |
| 16 before | 4 | magnification × 1,000 |
| 12 before | 4 | design size in points × 2^20 |
| 8 before | 4 | place of the list |
| 4 before | 4 | 1001 or 1002 |

**A character in the list**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in pixels |
| 2 | 2 | height |
| 4 | 2 | x of the reference point, from the left edge |
| 6 | 2 | y of the reference point, from the top row |
| 8 | 4 | place of the picture in the file, in units of 4 bytes for 1001 and in bytes for 1002. 0 if there is none |
| 12 | 4 | width for TeX, in design sizes × 2^20 |

**Pictures** have one bit for each pixel, rows from the top. The highest bit is the left pixel.

**Resolution.** monobit takes a magnification of 1,000 as 200 dots per inch.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [David Fuchs: The format of PXL files](https://tug.org/TUGboat/tb02-3/tb04fuchspxl.pdf)
- [monobit: `pxl.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/metafont/pxl.py)
