---
id: eci-graphic-editor
name: "ECI Graphic Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["eci", "ecp"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Proacher"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "ECI Graphic Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eci"]
opened_by: "open tool"
status: researched
needs: []
---

# ECI Graphic Editor

ECI Graphic Editor is a graphics program for the Commodore 64. Its pictures show two high-resolution frames in turn, so that their colours mix.

## How to recognise it

Extension `.eci` or `.ecp`. There is no signature; plain files are 32,770 bytes.

Names other tools give it: `ECI Graphic Editor`.

## Versions and variants

| Extension | Difference | Source |
|---|---|---|
| `.eci` | plain, 32,770 bytes | RECOIL |
| `.ecp` | packed | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed, two blended frames; read only |
| view64 | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, for version 1.0

## Samples

- [dexvert samples: eci](https://sembiance.com/fileFormatSamples/image/eci/)

## Original software

- [ECI Graphic Editor 1.0](https://csdb.dk/release/?id=19813), Commodore 64; writes the format (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

A plain file has 32,770 bytes:

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 40` |
| 2 | `$4000` | bitmap of the first picture, 8,000 bytes |
| 8,194 | `$6000` | eight sets of colours for the first picture, 1,024 bytes apart |
| 16,386 | `$8000` | bitmap of the second picture |
| 24,578 | `$A000` | eight sets of colours for the second picture |

The bitmaps have one bit for each pixel and are stored in squares of 8 × 8 pixels, 8 bytes each. Set n of the colours is for the lines whose number modulo 8 is n. One byte has the two colours for 8 pixels: the high half for the set bits, the low half for the clear ones. The first three squares of each row can't get new colours in time; RECOIL leaves them out and shows 296 × 200 pixels.

A packed file has a mark at offset 2 and the data from 3 on: the mark is followed by a count and the byte to repeat, other bytes stand for themselves. The result is a plain file from offset 2 on.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ECI_Graphic_Editor>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ECI_Graphic_Editor), CC0
- [dexvert: `src/format/image/eci.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/eci.js)
- [recoil: `recoil.fu` line 11159](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11159)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
