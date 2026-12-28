---
id: waren-story-sobject
name: "Waren Story model (SOBJECT)"
also_known_as: ["SOBJECT2"]
kinds: ["3D model or scene"]
extensions: ["sobject"]
mime_types: []
platforms: ["Windows"]
developers: ["ALT1"]
first_released: "<=2012"
date_basis: "sourced limit: the plug-in's author discussed the files in a forum in 2012, the year of the game's test in English"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Waren Story model (SOBJECT)

Models of the Korean online role-playing game Waren Story, with their textures. The maker also made Twelve Sky.

## How to recognise it

The file starts with the text `SOBJECT2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the first mesh with its textures, with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_WarenStory_sobject.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_WarenStory_sobject.py)
- Forum topic from 2012, by the same author: [Waren Story](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Waren%20Story_9305.md)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for this game and for Twelve Sky. No saved copy of a site of the game was found.

## Related formats

- [Twelve Sky model (SOBJECT, MOBJECT)](../t/twelve-sky-2-model.md): older games of the same maker

## Technical specification

Numbers have 4 bytes and the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `SOBJECT2` |
| 8 | 4 | kind; 1 for a model |
| 12 | 4 | not known |
| 16 | 372 | not known |
| 388 | 4 | number of meshes |

Each mesh has:

| Size | Meaning |
|---|---|
| 4 | number of corners, n |
| n × 76 | corners: position at 0 (three floating-point numbers), texture coordinates at 68 (two) |
| 4 | number of triangles, t |
| t × 6 | three corner numbers of 2 bytes for each triangle |
| n × 32 | not known |
| t × 12 | not known |

After the meshes come up to three textures: colour, normals and shine. Each starts with a number that is 0 if the texture is missing. Otherwise its unpacked size, its packed size and a [DDS](../d/directdraw-surface.md) file packed with zlib follow.

## Open questions and notes

- A file often has several meshes of the same thing, perhaps for different distances. The plug-in shows only the first.
- Files whose name ends in 2 hold models. Those ending in 1 hold something else, which isn't described.
- No second reader was found by a web search and a search of the repositories on GitHub in December 2026.

## Sources

- [4Gamer: Waren Story, with the names of its makers](https://www.4gamer.net/games/124/G012469/)
- [`fmt_WarenStory_sobject.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_WarenStory_sobject.py)
- [Waren Story](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Waren%20Story_9305.md)
