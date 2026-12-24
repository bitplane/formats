---
id: dreamcast-pvp-palette
name: "Dreamcast PVP palette"
also_known_as: ["PVPL", "PVR palette"]
kinds: ["texture"]
extensions: ["pvp"]
mime_types: []
platforms: ["Dreamcast"]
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
needs: ["date", "samples", "official document"]
---

# Dreamcast PVP palette

The colours for a Dreamcast texture with 16 or 256 colours. The texture itself, a PVR file, holds only the colour numbers.

## How to recognise it

`PVPL` at the start. The number at 4 is the size of the file minus 8.

## Versions and variants

| Code at 8 | Colour |
| --- | --- |
| 0 | ARGB 1555 |
| 1 | RGB 565 |
| 2 | ARGB 4444 |
| 6 | ARGB 8888 |

## What opens it

| Program | What it does |
|---|---|
| - [Puyo Tools](https://github.com/nickworonekin/puyotools) | uses it to open PVR textures, and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Puyo Tools, [PvrPalette.cs](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Pvr/PvrPalette.cs), [PvrPaletteEncoder.cs](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Pvr/PvrPaletteEncoder.cs) and [PvrPixelFormat.cs](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Pvr/PvrPixelFormat.cs): code of reader and writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PVR Texture (Sega Dreamcast)](../p/pvr-texture.md), the textures

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `PVPL` |
| 4 | 4 | size of what follows |
| 8 | 1 | code of the colours, see above |
| 9 | 5 | 0 |
| 14 | 2 | number of colours |
| 16 | | the colours, 2 bytes each, or 4 with code 6 |

In the names of the colour kinds the first letter stands for the highest bits.

## Open questions and notes

- The list of codes in the source also has 3 (YUV 422) and 4 (bump map), which make sense for textures only.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [PvrPalette.cs](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Pvr/PvrPalette.cs)
- [PvrPaletteEncoder.cs](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Pvr/PvrPaletteEncoder.cs)
- [PvrPixelFormat.cs](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Pvr/PvrPixelFormat.cs)
