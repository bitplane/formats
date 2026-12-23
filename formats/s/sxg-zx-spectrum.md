---
id: sxg-zx-spectrum
name: "SXG (ZX Spectrum)"
also_known_as: []
kinds: ["raster"]
extensions: ["sxg"]
mime_types: []
platforms: ["ZX Evolution"]
developers: []
first_released: "~2012"
date_basis: "estimate, with a sourced limit of <=2018"
registry_ids:
  just_solve: "SXG (ZX Spectrum)"
  pronom: ["fmt/1583"]
  wikidata: []
  loc: []
  dexvert: ["sxg"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# SXG (ZX Spectrum)

SXG is a graphics format for the Spectrum ZX. SXG stands for "Speccy eXtended Graphic".

## How to recognise it

`.sxg` files start with `0x7F SXG`

Names other tools give it: `Speccy eXtended Graphics bitmap`.

## Versions and variants

The header gives the kind: 16 colours or 256 colours.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both kinds in any size; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout comes from RECOIL.

## Samples

- [zxart.ee](https://web.archive.org/web/20251001020334/https://zxart.ee/eng/graphics/database/pictureType:sxg/sortParameter:date/sortOrder:desc/resultsType:zxitem/) (archived copy)
- [dexvert samples: sxg](https://sembiance.com/fileFormatSamples/image/sxg/)

## Original software

None recorded yet.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

Low byte first. The kind is at 7, the width at 8 and the height at 10. The distance to the palette is at 12 and the distance to the pixels at 14; both count from just after the number. Each colour has 16 bits, five for red, green and blue. If the top bit is clear, the values go from 0 to 24. The pixels are not packed. From [RECOIL's `recoil.fu`, line 7297](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7297).

## Open questions and notes

- PRONOM says the format was mostly used in early ZX Spectrum games. RECOIL treats it as a format of the much later ZX Evolution.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 4.2.0, 2018-02-20)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SXG_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 7297](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7297)
- <https://pronom.nationalarchives.gov.uk/fmt/1583>
