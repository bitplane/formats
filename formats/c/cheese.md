---
id: cheese
name: "Cheese"
also_known_as: []
kinds: ["raster"]
extensions: ["che"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Cheese"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cheese"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Cheese

Pictures from Cheese, a drawing program for the Commodore 64. They have 160 × 200 pixels and 16 colours.

## How to recognise it

There is no signature. The files are exactly 20,482 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: plain multicolour bitmap |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [dexvert samples: cheese](https://sembiance.com/fileFormatSamples/image/cheese/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. After 2 bytes for the load address come 8,000 bytes with the pixels, 2 bits each. Two colours for each square of 4 × 8 pixels start at 16,898, the third at 18,434, and the background colour is at 20,479.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cheese), CC0
- [dexvert: `src/format/image/cheese.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cheese.js)
- [recoil: `recoil.fu` line 10778](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10778)
