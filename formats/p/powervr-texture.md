---
id: powervr-texture
name: "PowerVR texture"
also_known_as: ["PVR", "PVR3"]
kinds: ["texture"]
extensions: ["pvr"]
mime_types: []
platforms: []
developers: ["Imagination Technologies"]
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

# PowerVR texture

Textures for the PowerVR graphics chips by Imagination Technologies. A file can hold a plain picture, a cube map, an array of surfaces or a solid block, with reduced copies. It is not the [Dreamcast's PVR texture](../p/pvr-texture.md), although that console also had a PowerVR chip and uses the same extension.

## How to recognise it

| Version | Beginning |
|---|---|
| 3 | `50 56 52 03` (`PVR` and the byte 3); the bytes are the other way round in a file with the high byte first |
| 2 | `34 00 00 00` (the size of the header, 52), and `PVR!` at offset 44 |
| 1 | `2C 00 00 00` (the size of the header, 44) |

The Dreamcast's files begin with `PVRT` or `GBIX`.

## Versions and variants

Three versions of the header, in the table above.

## What opens it

| Program | What it does |
|---|---|
| [PowerVR Native SDK](https://github.com/powervr-graphics/Native_SDK) (open source, C++) | the maker's own code; has the layouts of all three versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PVR File Format Specification](https://docs.imgtec.com/specifications/pvr-file-format-specification/html/index.html), version 3.0.0, by the maker
- [Header layouts of the older versions](https://github.com/powervr-graphics/Native_SDK/blob/eadb2b7a7a5fc2432ead5ee64c6155e11764370c/framework/PVRCore/textureio/FileDefinesPVR.h), in the maker's source

## Samples

None found yet.

## Original software

- PVRTexTool, by the maker, part of the PowerVR tools

## Related formats

- [PVR Texture (Sega Dreamcast)](../p/pvr-texture.md): another format with the same extension
- [KTX2](../k/ktx2.md) and [DDS](../d/directdraw-surface.md): other texture files

## Technical specification

Version 3 has these fields after the version number: flags (2 means that the colours are already multiplied by the alpha value), pixel format (64 bits), colour space, channel type, height, width, depth, number of surfaces, number of faces, number of picture sizes, and size of the extra data. All but the pixel format are 32-bit numbers. Extra data follows the header, then the texture.

Versions 1 and 2 have only 32-bit numbers: size of the header, height, width, number of smaller copies, pixel format (lowest 8 bits) with flags, size of the data, bits per pixel, and the masks for red, green, blue and alpha. Version 2 goes on with `PVR!` and the number of surfaces.

If the upper half of the pixel format is 0, the lower half is a number from a list: PVRTC (0 to 3), PVRTC-II, ETC1, DXT/BC, ETC2, EAC, ASTC, Basis Universal and others.

## Open questions and notes

None recorded yet.

## Sources

- <https://docs.imgtec.com/specifications/pvr-file-format-specification/html/topics/pvr-header-format.html>
- <https://github.com/powervr-graphics/Native_SDK/blob/eadb2b7a7a5fc2432ead5ee64c6155e11764370c/framework/PVRCore/textureio/FileDefinesPVR.h>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `PowerVR PVR texture format (old)`, `(v2.x)` (this one begins `PVR` and the byte 3, which the maker calls version 3)
- Date: no source
