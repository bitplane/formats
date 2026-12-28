---
id: amazfit-bip-font
name: "Amazfit Bip font (NEZK)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ft"]
mime_types: []
platforms: ["smartwatches"]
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
needs: ["date", "original software"]
---

# Amazfit Bip font (NEZK)

The font of the Amazfit Bip, a watch. It has pictures of 16 × 16 pixels, as in the [font of the Mi Band 2](../m/mi-band-2-font.md), but lists its characters in ranges.

## How to recognise it

`NEZK`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [bipfont.py](https://github.com/amazfitbip/tools) (Python) | takes the letters out as BMP files and puts them back |
| [Amazfit Bip FontROM builder](https://github.com/perillamint/amazfit-bip-fontrom-builder) (web page or Node.js) | makes the font file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [amazfitbip tools: `bipfont.py`](https://github.com/amazfitbip/tools/blob/1e8971cea96228697b4ec1a2bda2ea87653bf27a/bipfont.py), source of a reader and writer
- [Amazfit Bip FontROM builder: `BipFont.js`](https://github.com/perillamint/amazfit-bip-fontrom-builder/blob/3cba32bd6bd80b93957ba9954c4ffe8a06d94302/src/BipFont.js), source of another reader and writer

## Samples

Two Korean fonts from the repository of a font maker for the watch. Both start with `NEZK`:

- [`hogamm_kr.ft`](https://github.com/jacegem/amazfit-bip/blob/ef43dcc5e7a5a44645c6d7b312bcf1f7bfbaeb8b/font/ft/hogamm_kr.ft) (1,363,240 bytes)
- [`pack_malgunsl.ft`](https://github.com/jacegem/amazfit-bip/blob/ef43dcc5e7a5a44645c6d7b312bcf1f7bfbaeb8b/font/ft/pack_malgunsl.ft) (417,208 bytes)
From a changed firmware by Mr Postman:

- [`ES_Google_MrPostman.ft`](https://github.com/azagramac/customFirmware-AmazfitBip/blob/70ea38f551e1e1e91bedd2d93e5ae9c204b6101d/lasted/ES_Google_MrPostman.ft) (73,921 bytes)

## Original software

Not found. archive.org was searched for the watch, its fonts and its firmware.

## Related formats

- [Mi Band 2 font (HMZK)](../m/mi-band-2-font.md): a similar font

## Technical specification

From the source of `bipfont.py`. Numbers have 2 bytes, the low one first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `NEZK` |
| 4 | 28 | not known. The tool writes `08`, five bytes `FF`, `01 00 00 00` and `FF` for the rest |
| 32 | 2 | number of ranges |
| 34 | | ranges, 6 bytes each |
| | | letters, 33 bytes each |

A range has its first Unicode number, its last one, and the number of letters before the range.

A letter has 32 bytes for its picture, two for each row from the top. The highest bit of the first byte is the left pixel. The last byte has the place of the last used column, counted from 0, in its high 4 bits, and an empty space at the top in its low 4 bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [amazfitbip tools: `bipfont.py`](https://github.com/amazfitbip/tools/blob/1e8971cea96228697b4ec1a2bda2ea87653bf27a/bipfont.py)
