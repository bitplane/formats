---
id: graphics-processor
name: "Graphics Processor"
also_known_as: []
kinds: ["raster"]
extensions: ["pg1", "pg2", "pg3"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Graphics Processor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graphicsProcessor"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Graphics Processor

Graphics Processor is a file format for the Atari ST.

`pg1` files are 16 colors and 320x200

`pg2` files are 4 colors and 640x400

`pg3` files are mono and 640x400

## How to recognise it

The test files I have located are all exactly 32331 bytes long. Not sure if this is always the case or not.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: plain and packed, three screen modes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [dexvert samples: graphicsProcessor](https://sembiance.com/fileFormatSamples/image/graphicsProcessor/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graphics_Processor), CC0
- [dexvert: `src/format/image/graphicsProcessor.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/graphicsProcessor.js)
- [recoil: `recoil.fu` line 13137](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13137)
