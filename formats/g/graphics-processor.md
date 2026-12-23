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
status: researched
needs: ["date", "original software"]
---

# Graphics Processor

Graphics Processor is a paint program for the Atari ST, with one format for each of the computer's screen modes.

## How to recognise it

Plain files are exactly 32,331 bytes long and begin with a zero byte. The second byte tells the kind.

## Versions and variants

| Extension | Picture | Source |
|---|---|---|
| `.pg1` | 320 by 200, 16 colours | RECOIL |
| `.pg2` | 640 by 200, 4 colours | RECOIL |
| `.pg3` | 640 by 400, 2 colours | RECOIL |

Each can be plain or packed.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| abydos | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: graphicsProcessor](https://sembiance.com/fileFormatSamples/image/graphicsProcessor/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a zero byte, a byte with the screen mode (0 to 2, or 10 to 12 if packed) and a palette of 16 colours. Plain pixels start at offset 331. Packed files repeat small groups of pixels, each with a count in front.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graphics_Processor), CC0
- [dexvert: `src/format/image/graphicsProcessor.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/graphicsProcessor.js)
- [recoil: `recoil.fu` line 13137](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13137)
