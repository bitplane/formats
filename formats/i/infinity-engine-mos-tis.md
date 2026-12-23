---
id: infinity-engine-mos-tis
name: "Infinity Engine MOS / TIS"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["mos", "tis", "tiz"]
mime_types: []
platforms: []
developers: []
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["infinityEngineGraphic", "infinityEngineTileset"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Infinity Engine MOS / TIS

No description yet.

## How to recognise it

Names other tools give it: `Infinity Engine graphic`, `Infinity Engine compressed graphic`, `Infinity Engine tileset`, `Infinity Engine Tileset (Compressed)`, `Infinity Engine compressed Tileset`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture |
| vibeExtract (AI-written decoder in dexvert) | decodes the picture |
| GemRB | decodes the picture: hand-written readers for MOS V1, compressed MOS and MOS V2, and for TIS with a palette or PVR pages |
| Near Infinity | decodes the picture: Java; reads MOS V1 pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Baldur's_Gate_(video_game)>

## Samples

- [dexvert samples: infinityEngineGraphic](https://sembiance.com/fileFormatSamples/image/infinityEngineGraphic/)
- [dexvert samples: infinityEngineTileset](https://sembiance.com/fileFormatSamples/image/infinityEngineTileset/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Baldur's_Gate_(video_game)>
- [dexvert: `src/format/image/infinityEngineGraphic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/infinityEngineGraphic.js)
- [dexvert: `src/format/image/infinityEngineTileset.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/infinityEngineTileset.js)
- `sources/p3/misc/gemrb_mos.cpp` (survey file; public link needed) (github.com/gemrb/gemrb)
- `sources/p3/misc/near.md` (survey file; public link needed) (github.com/NearInfinityBrowser/NearInfinity)
