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
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sxg"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# SXG (ZX Spectrum)

SXG is a graphics format for the Spectrum ZX. SXG stands for "Speccy eXtended Graphic".

## How to recognise it

`.sxg` files start with `0x7F SXG`

Names other tools give it: `Speccy eXtended Graphics bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header SXG, 16 or 256 colours of any size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [zxart.ee](https://zxart.ee/eng/graphics/database/pictureType:sxg/sortParameter:date/sortOrder:desc/resultsType:zxitem/)
- [dexvert samples: sxg](https://sembiance.com/fileFormatSamples/image/sxg/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 4.2.0, 2018-02-20)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SXG_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 7297](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7297)
