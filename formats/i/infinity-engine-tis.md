---
id: infinity-engine-tis
name: "Infinity Engine TIS"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tis", "tiz"]
mime_types: []
platforms: []
developers: ["BioWare"]
first_released: "1998"
date_basis: "sourced; the year of the first game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["infinityEngineTileset"]
opened_by: "open tool"
status: researched
needs: []
---

# Infinity Engine TIS

A set of small squares from which the maps in the games of the Infinity Engine, such as Baldur's Gate, are built. The file has only the pictures; where each square goes is in a separate WED file.

## How to recognise it

Begins `TIS V1`, with spaces after both parts.

Names other tools give it: `Infinity Engine tileset`.

## Versions and variants

| Kind | What it is | Source |
|---|---|---|
| With a palette | 256 colours for each square; the length of a square is given as 5120 | [IESDP](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/tis_v1.htm) |
| With PVRZ | only for the Enhanced Edition games; the pixels are in other files, and the length of a square is given as 12 | [IESDP](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/tis_v1.htm) |
| TIZ | another extension, `.tiz` | dexvert |

## What opens it

| Program | What it does |
|---|---|
| [GemRB](https://github.com/gemrb/gemrb) (C++) | decodes both kinds |
| [Near Infinity](https://github.com/NearInfinityBrowser/NearInfinity) (Java) | decodes both kinds |
| dexvert | AI-written decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IESDP: TIS](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/tis_v1.htm), by the players' community

## Samples

- [dexvert samples: infinityEngineTileset](https://sembiance.com/fileFormatSamples/image/infinityEngineTileset/)

## Original software

- Baldur's Gate (1998) and other games

## Related formats

- [Infinity Engine MOS](../i/infinity-engine-mos.md): large pictures in the same games

## Technical specification

From IESDP. A header of 24 bytes has the name and version, the number of squares, the length of one square, the length of the header, and the side of a square in pixels, 64. In the kind with a palette, each square has 256 colours, stored blue, green, red and an unused byte, and then 64 × 64 pixels with one byte each. Colour 0 is always transparent. Nothing is packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Baldur's_Gate_(video_game)>
- [IESDP: TIS](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/tis_v1.htm)
- [GemRB: TISImporter.cpp](https://github.com/gemrb/gemrb/blob/master/gemrb/plugins/TISImporter/TISImporter.cpp)
- [dexvert: `src/format/image/infinityEngineTileset.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/infinityEngineTileset.js)
