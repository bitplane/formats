---
id: face-painter
name: "Face Painter"
also_known_as: []
kinds: ["raster"]
extensions: ["fpt", "fcp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Face Painter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["facePainter"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Face Painter

Face Painter is a paint program for the Commodore 64. Its pictures are in the machine's multicolour mode, 160 by 200.

## How to recognise it

Files appear to be exactly 10004 bytes in length.

Names other tools give it: `FacePainter :fpt:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: facePainter](https://sembiance.com/fileFormatSamples/image/facePainter/)

## Original software

- [Face Painter 1.0](https://csdb.dk/release/?id=30873), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a 2-byte load address, 8,000 bytes of bitmap, 1,000 bytes of screen colours at offset 8,002, 1,000 of colour memory at 9,002, and the background colour at 10,002. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Face_Painter), CC0
- [dexvert: `src/format/image/facePainter.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/facePainter.js)
- [recoil: `recoil.fu` line 10785](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10785)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 147
