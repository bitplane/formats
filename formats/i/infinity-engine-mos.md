---
id: infinity-engine-mos
name: "Infinity Engine MOS"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["mos"]
mime_types: []
platforms: []
developers: ["BioWare"]
first_released: "1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["infinityEngineGraphic"]
opened_by: "open tool"
status: researched
needs: []
---

# Infinity Engine MOS

A picture format of the Infinity Engine, the base of games such as Baldur's Gate. A MOS file holds one large picture, cut into squares.

## How to recognise it

MOS files begin with `MOS V1`, with spaces after the name, or `MOSC` if they are packed.

Names other tools give it: `Infinity Engine graphic`.

## Versions and variants

| Kind | What it is | Source |
|---|---|---|
| MOS V1 | squares with 256 colours each | IESDP |
| MOSC V1 | the same, packed with zlib | IESDP |
| MOS V2 | the pictures are in other files (PVRZ) | GemRB |

## What opens it

| Program | What it does |
|---|---|
| [GemRB](https://github.com/gemrb/gemrb) (C++) | decodes MOS V1, MOSC and V2 |
| [Near Infinity](https://github.com/NearInfinityBrowser/NearInfinity) (Java) | decodes both versions |
| dexvert | AI-written decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IESDP: MOS](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/mos_v1.htm)

## Samples

- [dexvert samples: infinityEngineGraphic](https://sembiance.com/fileFormatSamples/image/infinityEngineGraphic/)

## Original software

- Baldur's Gate (1998) and other games

## Related formats

- [Infinity Engine TIS](../i/infinity-engine-tis.md): the squares from which maps are built

## Technical specification

From IESDP: a MOS file has a header with the size and the number of squares, then a palette for each square, then the places of the pixels, then the pixels with one byte each.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Baldur's_Gate_(video_game)>
- [dexvert: `src/format/image/infinityEngineGraphic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/infinityEngineGraphic.js)
- [IESDP: MOS](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/mos_v1.htm)
- [Wikipedia: Infinity Engine](https://en.wikipedia.org/wiki/Infinity_Engine)
- [GemRB: MOSImporter.cpp](https://github.com/gemrb/gemrb/blob/master/gemrb/plugins/MOSImporter/MOSImporter.cpp)
