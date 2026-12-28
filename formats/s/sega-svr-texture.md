---
id: sega-svr-texture
name: "SVR texture"
also_known_as: ["SVR"]
kinds: ["texture"]
extensions: ["svr"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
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
needs: ["date", "developer", "samples"]
---

# SVR texture

Textures of games for the PlayStation 2. The format is a relative of the PVR textures of the Dreamcast and has the same headers.

## How to recognise it

`PVRT`, or `GBIX` with the `PVRT` part after it. The same letters begin a PVR texture. In an SVR texture the pixel format is 8 or 9 and the data format lies from 60 to 6D (hexadecimal).

## Versions and variants

| Data format | Meaning |
|---|---|
| 60 | rectangle, no palette |
| 61 | the same with the pixels in another order; only rom-properties names it |
| 62, 64 | 4 or 8 bits for a pixel, palette in another file |
| 66, 67 | 4 bits for a pixel, palette of RGB5A3; rectangle, square |
| 68, 69 | 4 bits for a pixel, palette of ARGB8888; rectangle, square |
| 6A, 6B | 8 bits for a pixel, palette of RGB5A3; rectangle, square |
| 6C, 6D | 8 bits for a pixel, palette of ARGB8888; rectangle, square |

The numbers are hexadecimal.

## What opens it

| Program | What it does |
|---|---|
| [Puyo Tools](https://github.com/nickworonekin/puyotools) | reads and writes the textures, free with source |

## Documentation

- [Puyo Tools, `SvrTextureDecoder.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Svr/SvrTextureDecoder.cs): the reader
- [Puyo Tools, `SvrDataFormat.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Svr/SvrDataFormat.cs) and [`SvrPixelFormat.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Svr/SvrPixelFormat.cs): the numbers of the formats
- [Puyo Tools, `SvrPalette.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Svr/SvrPalette.cs): the palette file
- [rom-properties, `pvr_structs.h`](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/fileformat/pvr_structs.h): names the PlayStation 2

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PVR Texture (Sega Dreamcast)](../p/pvr-texture.md): the same headers, for the Dreamcast
- [Sega GVR texture](../s/sega-gvr.md): the same family

## Technical specification

Numbers are little-endian. From the start of the `PVRT` part:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PVRT` |
| 4 | 4 | length |
| 8 | 1 | pixel format: 8 is RGB5A3, 9 is ARGB8888 |
| 9 | 1 | data format |
| 10 | 2 | not read by Puyo Tools |
| 12 | 2 | width |
| 14 | 2 | height |

The `GBIX` part before it is not always there. It holds a length and the global index, a number for the texture.

A palette file begins with `PVPL`. The pixel format is at 8 and the number of colours at 14.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Puyo Tools, `SvrTextureDecoder.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Svr/SvrTextureDecoder.cs)
- [Puyo Tools, `SvrDataFormat.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Svr/SvrDataFormat.cs)
- [`SvrPixelFormat.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Svr/SvrPixelFormat.cs)
- [Puyo Tools, `SvrPalette.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Svr/SvrPalette.cs)
- [rom-properties, `pvr_structs.h`](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/fileformat/pvr_structs.h)
