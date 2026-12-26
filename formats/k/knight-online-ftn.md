---
id: knight-online-ftn
name: "Knight Online FTN"
also_known_as: ["NTF"]
kinds: ["texture"]
extensions: ["ftn", "dxt"]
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

Only header version 3 is known. In a `.gtt` map file the same block follows other data. The `.dxt` textures of Knight Online have the length of a name (4 bytes) and the name in front of the block.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) (Java) | reads DXT1. DXT3 and DXT5 are in the code, but the author marks them as guesses |
| [OpenKO-blender](https://github.com/Open-KO/OpenKO-blender/tree/e47142e785f59529a894225471e328d9cd8b3ac4) (Blender add-on) | reads DXT1, DXT3 and DXT5 from `.dxt` files of the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Knight Online file format specifications](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/docs/02-file-format-specs.md) of OpenKO-blender, which call the format Noah Texture File, and [its reader](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/dxt_texture.py)
- Game Extractor's source, see below

## Samples

- [dexvert samples: knightOnlineFTNImage](https://sembiance.com/fileFormatSamples/image/knightOnlineFTNImage/)

## Original software

- [Knight Online clients](https://archive.org/details/knightonline2003), builds 1268 to 1861 among others
- [Knight Online, build 1268](https://archive.org/details/knightonline20040810), 10 August 2004
- [Knight Online, version 2689](https://archive.org/details/knight-online-v2689), with patches

All are at the Internet Archive. None of them was opened for this page.

## Related formats

- [N3 model](../a/ares-n3-mesh.md): the models of the game
- [DDS](../d/directdraw-surface.md): the usual file for the same texture compression

## Technical specification

Little-endian:

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | `NTF`, `03` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | kind of pixels as Direct3D numbers them: `DXT1`, `DXT3`, `DXT5`, or a small number such as 26 for 16 bits with 4 for each part |
| 16 | 4 | 1 if smaller levels follow |
| 20 | | compressed pixels |

## Open questions and notes

- OpenKO-blender skips more bytes after a DXT1 texture without smaller levels. What they hold isn't explained there.

## Sources

- [Knight Online file format specifications](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/docs/02-file-format-specs.md) and [`dxt_texture.py`](https://github.com/Open-KO/OpenKO-blender/blob/e47142e785f59529a894225471e328d9cd8b3ac4/openko_blender/formats/dxt_texture.py)
- Date: <https://en.wikipedia.org/wiki/Knight_Online>
- [Game Extractor: `Viewer_GTT_NTF_FTN_NTF.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_GTT_NTF_FTN_NTF.java)
