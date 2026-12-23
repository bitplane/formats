---
id: tricolor-rgb
name: "Tricolor RGB"
also_known_as: ["ZX Spectrum 3-frame RGB / tricolor"]
kinds: ["raster"]
extensions: ["3"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Tricolor RGB"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zx3"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Tricolor RGB

Tricolor RGB is a graphics format for the ZX Spectrum.

## How to recognise it

`.3` files are exactly 18432 bytes long

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: three frames in the order blue, red, green |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

None found yet.

## Samples

- [zxart.ee](https://zxart.ee/eng/graphics/database/pictureType:tricolor/sortParameter:date/sortOrder:desc/resultsType:zxitem/)
- [dexvert samples: zx3](https://sembiance.com/fileFormatSamples/image/zx3/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- also saved as .rgb, the same three frames in another colour order

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Tricolor_RGB), CC0
- [dexvert: `src/format/image/zx3.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/zx3.js)
- [recoil: `recoil.fu` line 6862](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6862)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
