---
id: infinity-engine-mos-tis
name: "Infinity Engine MOS / TIS"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["mos", "tis", "tiz"]
mime_types: []
platforms: []
developers: ["BioWare"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["infinityEngineGraphic", "infinityEngineTileset"]
opened_by: "open tool"
status: researched
needs: []
---

# Infinity Engine MOS / TIS

Picture formats of the Infinity Engine, the base of games such as Baldur's Gate. MOS holds one large picture. TIS holds the squares from which a map is built.

## How to recognise it

MOS files begin with `MOS V1`, with spaces after the name, or `MOSC` if they are packed.

Names other tools give it: `Infinity Engine graphic`, `Infinity Engine tileset`.

## Versions and variants

| Kind | What it is | Source |
|---|---|---|
| MOS V1 | squares with 256 colours each | IESDP |
| MOSC V1 | the same, packed with zlib | IESDP |
| MOS V2 | the pictures are in other files (PVRZ) | GemRB |
| TIS with palette | squares with 256 colours each | IESDP |
| TIS with PVRZ | only for the Enhanced Edition games | IESDP |
| TIZ | another extension for TIS | dexvert |

## What opens it

| Program | What it does |
|---|---|
| [GemRB](https://github.com/gemrb/gemrb) (C++) | decodes MOS V1, MOSC and V2, and both kinds of TIS |
| [Near Infinity](https://github.com/NearInfinityBrowser/NearInfinity) (Java) | decodes both versions of MOS and TIS |
| dexvert | AI-written decoders for both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IESDP: MOS](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/mos_v1.htm)
- [IESDP: TIS](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/tis_v1.htm)

## Samples

- [dexvert samples: infinityEngineGraphic](https://sembiance.com/fileFormatSamples/image/infinityEngineGraphic/)
- [dexvert samples: infinityEngineTileset](https://sembiance.com/fileFormatSamples/image/infinityEngineTileset/)

## Original software

- Baldur's Gate (1998) and other games

## Related formats

None recorded yet.

## Technical specification

From IESDP: a MOS file has a header with the size and the number of squares, then a palette for each square, then the places of the pixels, then the pixels with one byte each. A TIS file has for each square a palette of 256 colours and 64 by 64 plain pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Baldur's_Gate_(video_game)>
- [dexvert: `src/format/image/infinityEngineGraphic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/infinityEngineGraphic.js)
- [dexvert: `src/format/image/infinityEngineTileset.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/infinityEngineTileset.js)
- [IESDP: MOS](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/mos_v1.htm)
- [IESDP: TIS](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/tis_v1.htm)
- [Wikipedia: Infinity Engine](https://en.wikipedia.org/wiki/Infinity_Engine)
- [GemRB: MOSImporter.cpp](https://github.com/gemrb/gemrb/blob/master/gemrb/plugins/MOSImporter/MOSImporter.cpp)
- [GemRB: TISImporter.cpp](https://github.com/gemrb/gemrb/blob/master/gemrb/plugins/TISImporter/TISImporter.cpp)
