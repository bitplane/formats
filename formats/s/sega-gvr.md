---
id: sega-gvr
name: "Sega GVR texture"
also_known_as: []
kinds: ["texture"]
extensions: ["gvr"]
mime_types: []
platforms: ["GameCube", "Wii"]
developers: ["Sega"]
first_released: "2001"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Sega GVR texture

A texture format used in Sega's games for the GameCube and Wii. It follows the Dreamcast's PVR textures, but stores the pixels in the way the GameCube needs.

## How to recognise it

Contains `GVRT`, at the start or after a short block that begins `GBIX` (GameCube) or `GCIX` (Wii).

## Versions and variants

| Beginning | Where |
|---|---|
| `GBIX` | GameCube games |
| `GCIX` | Wii games |

From PNGCrushCS.

## What opens it

| Program | What it does |
|---|---|
| Puyo Tools | the textures it can work with include GVR |
| PNGCrushCS | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: GVR texture notes](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Gvr/SPEC.md), based on Puyo Tools and notes by GameCube fans
- [Puyo Tools](https://github.com/nickworonekin/puyotools), open source

## Samples

None recorded yet.

## Original software

- [Skies of Arcadia Legends](https://archive.org/details/SkiesOfArcadiaLegendsUSA) (Sega, GameCube): the American version

Sega's own tools for these files were not found.

## Related formats

- [PVR Texture](../p/pvr-texture.md): the Dreamcast format

## Technical specification

After `GVRT` come the length, the palette kind and flags, the pixel kind, the width and the height. Lengths are low byte first; everything else is high byte first. A palette and smaller copies of the picture are optional. The palette can be in a separate `.gvp` file. The pixels are in one of the GameCube's own forms, stored in small blocks.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GameCube>
- <https://github.com/nickworonekin/puyotools>
- [PNGCrushCS: GVR texture notes](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Gvr/SPEC.md)
