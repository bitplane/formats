---
id: knight-online-ftn
name: "Knight Online FTN"
also_known_as: ["NTF"]
kinds: ["texture"]
extensions: ["ftn"]
mime_types: []
platforms: ["Windows"]
developers: ["Mgame Corporation", "Noahsystem"]
first_released: "~2002"
date_basis: "sourced; the year the game came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["knightOnlineFTNImage"]
opened_by: "open tool"
status: researched
needs: []
---

# Knight Online FTN

Texture files from Knight Online, an online game from 2002 by Mgame and Noahsystem. Game Extractor lists a second game, Legend of Ares, as using the same files.

## How to recognise it

Files begin with `NTF` and the byte `03`, and have a texture type such as `DXT1` at offset 12.

## Versions and variants

Only header version 3 is known. In a `.gtt` map file the same block follows other data.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) (Java) | reads DXT1. DXT3 and DXT5 are in the code, but the author marks them as guesses |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No published description was found. The layout comes from Game Extractor's source.

## Samples

- [dexvert samples: knightOnlineFTNImage](https://sembiance.com/fileFormatSamples/image/knightOnlineFTNImage/)

## Original software

None recorded yet.

## Related formats

- [DDS](../d/directdraw-surface.md): the usual file for the same texture compression

## Technical specification

Little-endian:

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | `NTF`, `03` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | `DXT1`, and perhaps `DXT3` or `DXT5` |
| 16 | 4 | unknown, 1 |
| 20 | | compressed pixels |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Knight_Online>
- [Game Extractor: `Viewer_GTT_NTF_FTN_NTF.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_GTT_NTF_FTN_NTF.java)
