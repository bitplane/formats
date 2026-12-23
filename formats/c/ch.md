---
id: ch
name: "CH$"
also_known_as: []
kinds: ["raster"]
extensions: ["ch$"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "CH$"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxCHR"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# CH$

CH$ is a graphics format for the ZX Spectrum.

## How to recognise it

`.ch$` files start with ASCII "`chr$`"

Names other tools give it: `ZX Spectrum CHR$ bitmap`, `ZX Spectrum CHR`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header chr$, cells of 9 or 18 bytes, one or two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [zxart.ee](https://zxart.ee/eng/graphics/database/pictureType:chr$/sortParameter:date/sortOrder:desc/resultsType:zxitem/)
- [dexvert samples: zxCHR](https://sembiance.com/fileFormatSamples/image/zxCHR/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CH%24), CC0
- [recoil: `recoil.fu` line 7121](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7121)
