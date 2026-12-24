---
id: fli-profi
name: "FLI Profi"
also_known_as: []
kinds: ["raster"]
extensions: ["fpr"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Crest"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "FLI Profi"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fpr"]
opened_by: "open tool"
status: researched
needs: []
---

# FLI Profi

FLI Profi is a paint program for the Commodore 64. It uses [Flexible Line Interpretation](../f/flexible-line-interpretation.md), a trick that allows more colours close together.

## How to recognise it

Extension `.fpr`; dexvert also lists `.flp`. Files are exactly 18,370 bytes and have no signature.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, with the sprites

## Samples

- [dexvert samples: fpr](https://sembiance.com/fileFormatSamples/image/fpr/)

## Original software

- [FLI Profi 1.0](https://csdb.dk/release/?id=12671), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md)

## Technical specification

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `80 37` |
| 2 | `$3780` | first sprite, 63 bytes |
| 66 | `$37C0` | second sprite |
| 322 | `$38C0` | third sprite |
| 386 | `$3900` | fourth sprite |
| 642 | `$3A00` | for each line, the sprite colour for the value 01 |
| 898 | `$3B00` | for each line, the colour for the value 11 of the bitmap in the first 24 columns, in the high half |
| 1,098 | `$3BC8` | sprite colour for the value 10 |
| 1,099 | `$3BC9` | sprite colour for the value 11 |
| 1,154 | `$3C00` | colour memory, 1,000 bytes |
| 2,178 | `$4000` | eight sets of screen colours, 1,024 bytes apart |
| 10,370 | `$6000` | bitmap, 8,000 bytes |

The rows from 642 to 1,099 come only from RECOIL's code; the C64 format list doesn't have them.

The picture has 160 × 200 pixels with 2 bits each: 00 is black, 01 the high half of the byte in the screen colours, 10 its low half, 11 the colour memory. Set n of the screen colours is for the lines whose number modulo 8 is n.

In the first 24 columns the screen colours can't be changed in time. There the bitmap has light grey for 01 and 10 and a colour for each line for 11, and sprites lie above it. In RECOIL the sprite for line y starts at offset 2 + 64 × s, where s is y ÷ 42, rounded down, and 5 more if bit 1 of y + 1 is set. The row in the sprite is y ÷ 2, rounded down, modulo 21. A row has 3 bytes with 2 bits for each pixel; the value 00 lets the bitmap show.

## Open questions and notes

- By this rule RECOIL reads places for more than the four sprites that the C64 format list names: s runs from 0 to 9.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FLI_Profi>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FLI_Profi), CC0
- [recoil: `recoil.fu` line 11696](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11696)
- [dexvert: `src/format/image/fpr.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fpr.js)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
