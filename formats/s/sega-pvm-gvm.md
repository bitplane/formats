---
id: sega-pvm-gvm
name: "PVM and GVM texture archives"
also_known_as: ["PVMH", "GVMH"]
kinds: ["document, catalogue or container", "texture"]
extensions: ["pvm", "gvm"]
mime_types: []
platforms: ["Dreamcast", "GameCube", "Windows"]
developers: ["Sega"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# PVM and GVM texture archives

Archives for the textures of games by Sega: PVM holds PVR textures of the Dreamcast, GVM holds GVR textures of the GameCube. Nothing else can be stored in them.

## How to recognise it

The file starts with the letters `PVMH` or `GVMH`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Puyo Tools](https://github.com/nickworonekin/puyotools) | reads and writes both |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | reads PVM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Puyo Tools, PVM archive](https://github.com/nickworonekin/puyotools/wiki/PVM-Archive): the layout
- [Puyo Tools, `PvmReader.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Archives/Formats/Pvm/PvmReader.cs) and [`GvmReader.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Archives/Formats/Gvm/GvmReader.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PVR Texture (Sega Dreamcast)](../p/pvr-texture.md) and [Sega GVR texture](../s/sega-gvr.md): the textures in them

## Technical specification

The size at 4 and all lengths of textures have the low byte first in both. In GVM the flags and the number of textures have the high byte first, in PVM the low byte.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PVMH` or `GVMH` |
| 4 | 4 | offset of the first texture, minus 8 |
| 8 | 2 | flags: what the entries hold |
| 10 | 2 | number of textures |
| 12 | | an entry for each |

An entry starts with its number, from 0 on (2 bytes). These parts follow in this order, each only if its flag is set:

| Flag | Size | Part |
|---|---|---|
| 8 | 28 | name, without an ending |
| 4 | 2 | the texture's kind of pixels and kind of data |
| 2 | 2 | size: the lowest 4 bits are the width, the next 4 the height, each as a power: 1 << (value + 2) |
| 1 | 4 | global index |

Then come the textures, each starting at a multiple of 16. A texture begins with `PVRT` or `GVRT` and its length minus 8. It never has the part `GBIX` in front, because the global index is in the entry.

In a PVM file other parts can stand between the textures, also with four letters and a length minus 8. Puyo Tools skips them.

## Open questions and notes

- Some GVM files of Billy Hatcher and the Giant Egg give a length for the last texture that is 16 too large, says the reader.

## Sources

- Date: no source
- [Puyo Tools](https://github.com/nickworonekin/puyotools)
- [Puyo Tools, PVM archive](https://github.com/nickworonekin/puyotools/wiki/PVM-Archive)
- [Puyo Tools, `PvmReader.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Archives/Formats/Pvm/PvmReader.cs)
- [`GvmReader.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Archives/Formats/Gvm/GvmReader.cs)
