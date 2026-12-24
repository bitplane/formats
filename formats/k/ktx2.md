---
id: ktx2
name: "KTX2"
also_known_as: ["KTX 2.0"]
kinds: ["texture"]
extensions: ["ktx2"]
mime_types: ["image/ktx2"]
platforms: []
developers: ["Khronos Group"]
first_released: "2021"
date_basis: "sourced"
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

# KTX2

KTX2 is the second version of the Khronos Group's file for textures, the pictures that graphics chips paint onto 3D shapes. It uses the format numbers of Vulkan, the newer graphics system. It can hold Basis Universal data, which a program turns into whatever compressed form the graphics chip wants.

## How to recognise it

Files begin with `AB 4B 54 58 20 32 30 BB 0D 0A 1A 0A`: `KTX 20` between two marks. [KTX version 1](../k/ktx.md) has `11` instead of `20`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 2.0 drafts | 1 August and 4 September 2020 | Marked as ratified in the second draft | [Specification](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html) |
| 2.0.0 | 18 April 2021 | First release | [Specification](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html) |
| 2.0.1 | 9 December 2022 | Limits on 1D and 3D compressed textures; fixes | [Specification](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html) |
| 2.0.2 | 7 September 2023 | How to register new kinds of compression | [Specification](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html) |
| 2.0.3 | 20 February 2024 | Small fixes | [Specification](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html) |
| 2.0.4 | 20 February 2025 | Small fixes | [Specification](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html) |

Changes from version 1: Vulkan format numbers instead of OpenGL ones, always little-endian, smallest size of the picture first, and an optional extra layer of compression.

## What opens it

| Program | What it does |
|---|---|
| [KTX-Software](https://github.com/KhronosGroup/KTX-Software) (Khronos) | the official library and tools: reads and writes |
| GDAL | reads and writes the Basis Universal kinds only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KTX 2.0 specification](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html)
- [Khronos announcement](https://www.khronos.org/news/press/khronos-ktx-2-0-textures-enable-compact-visually-rich-gltf-3d-assets)
- [GDAL: KTX2](https://gdal.org/en/stable/drivers/raster/ktx2.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [KTX](../k/ktx.md): version 1
- [Basis Universal](../b/basis-universal.md): the compression often used inside
- [DDS](../d/directdraw-surface.md): Microsoft's file for the same job

## Technical specification

After the 12-byte signature:

| Field | Size |
|---|---|
| Vulkan format number, size of one value | 4 each |
| width, height, depth | 4 each |
| number of layers, cube faces, sizes | 4 each |
| kind of extra compression, such as BasisLZ or Zstandard | 4 |
| offset and length of a description of the pixels | 4 each |
| offset and length of named values | 4 each |
| offset and length of shared compression data | 8 each |
| for each size: offset, stored length, unpacked length | 8 each |

This list starts with the largest size, though the data of the smallest comes first in the file. Offsets count from the start of the file. Rows of plain pixels are not filled up.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.khronos.org/news/press/khronos-ktx-2-0-textures-enable-compact-visually-rich-gltf-3d-assets>
- [gdal: `doc/source/drivers/raster/ktx2.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/ktx2.rst)
- [KTX 2.0 specification](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html)
- [IANA: image/ktx2](https://www.iana.org/assignments/media-types/image/ktx2)
