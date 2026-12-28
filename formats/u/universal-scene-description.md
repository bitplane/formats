---
id: universal-scene-description
name: "Universal Scene Description (USD)"
also_known_as: ["USD", "OpenUSD", "USDA", "USDC", "USDZ", "Crate"]
kinds: ["3D model or scene", "animation", "document, catalogue or container"]
extensions: ["usd", "usda", "usdc", "usdz"]
mime_types: []
platforms: ["any"]
developers: ["Pixar"]
first_released: "<=2016"
date_basis: "sourced limit: the year in which Pixar published the source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Universal Scene Description (USD)

Pixar made USD to describe whole film scenes that many people work on at once. A scene is put together from layers: one file can refer to others and change single values in them without touching them. There is a text form, a binary form called Crate and a zip form for sending a scene as one file.

## How to recognise it

| Form | Start of the file |
|---|---|
| text, `.usda` | `#usda 1.` and a digit; older files `#sdf 1.4.32` |
| binary, `.usdc` | `PXR-USDC` |
| package, `.usdz` | a zip archive whose files are stored without packing |

A `.usd` file may be text or binary.

## Versions and variants

The binary form has a version of three numbers in the head, from 0.0.1 to 0.16.0 in the source used here. The more important steps: 0.4.0 packs the sections, 0.5.0 packs lists of whole numbers, 0.6.0 lists of floating-point numbers, 0.7.0 has 64-bit lengths of lists.

## What opens it

| Program | What it does |
|---|---|
| OpenUSD | Pixar's own library and tools, among them `usdcat`, which turns one form into the other |
| TinyUSDZ | a small reader and writer by others; it reads binary files from version 0.4.0 on |
| assimp | reads USD by way of TinyUSDZ |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [crateFile.h](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/crateFile.h), [crateFile.cpp](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/crateFile.cpp), [crateDataTypes.h](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/crateDataTypes.h), [integerCoding.cpp](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/integerCoding.cpp) and [fastCompression.cpp](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/base/tf/fastCompression.cpp): the binary form in Pixar's source
- [usdaFileFormat.cpp](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/usdaFileFormat.cpp): the first line and the versions of the text form
- [spec_usdz.rst](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/docs/spec_usdz.rst): the specification of the package
- [crate-reader.cc](https://github.com/lighttransport/tinyusdz/blob/699f5641c20ecc7b6f4f38d1cc2b31d0c482a61a/src/legacy/crate-reader.cc) and [crate-format.hh](https://github.com/lighttransport/tinyusdz/blob/699f5641c20ecc7b6f4f38d1cc2b31d0c482a61a/src/legacy/crate-format.hh) of TinyUSDZ
- [Up axis](https://openusd.org/release/api/group___usd_geom_up_axis__group.html) and [linear units](https://openusd.org/release/api/group___usd_geom_linear_units__group.html), in the manual of the library

## Samples

- Test files of the USD working group: [`McUsd.usda`](https://github.com/usd-wg/assets/blob/091bb5c6f8eb665ad4cf9d6c10025cecc07eda88/full_assets/McUsd/McUsd.usda) (116,893 bytes), [`McUsd.usdz`](https://github.com/usd-wg/assets/blob/091bb5c6f8eb665ad4cf9d6c10025cecc07eda88/full_assets/McUsd/McUsd.usdz) (4,722,810) and [`SoC-ElephantWithMonochord.usdc`](https://github.com/usd-wg/assets/blob/091bb5c6f8eb665ad4cf9d6c10025cecc07eda88/full_assets/ElephantWithMonochord/SoC-ElephantWithMonochord.usdc) (851,298)
- [`basisCurves.usda`](https://github.com/PixarAnimationStudios/OpenUSD/blob/c90657089762f2031ee24a0f253b545c18c53840/extras/usd/examples/usdGeomExamples/basisCurves.usda) (6,250 bytes), an example of Pixar
- [Models of Apple products](https://archive.org/details/apple_usdz_early_2022): `.usdz` files of early 2022, such as `airtag_ios14.usdz` (580,752 bytes)

## Original software

- [OpenUSD](https://github.com/PixarAnimationStudios/OpenUSD/releases), Pixar, free, with source: the oldest release there is [0.7.0](https://github.com/PixarAnimationStudios/OpenUSD/releases/tag/v0.7.0) of 8 August 2016

## Related formats

- [glTF](../g/gltf.md) is the other modern format for 3D scenes on the web and on phones.
- [COLLADA](../c/collada.md) and [FBX](../f/fbx.md) are older formats for exchange.

## Technical specification

**Scene.** A layer is a tree of prims, such as a mesh, a camera or a transformation. Prims have attributes, whose values can change with time, and relationships to other prims. References, payloads, variants and overrides combine several layers.

The up axis is Y or Z, right-handed in both cases. `metersPerUnit` gives the length of one unit; 0.01, a centimetre, is meant if it is missing.

**Binary form.** All numbers are little-endian. The head has 88 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `PXR-USDC` |
| 8 | 8 | version: three numbers with one byte each, the rest zero |
| 16 | 8 | where the table of contents starts |
| 24 | 64 | not used |

The table of contents has a 64-bit count, then for each section 16 bytes for the name, the start and the size, both 64-bit.

| Section | Content |
|---|---|
| `TOKENS` | all names, each closed by a zero byte |
| `STRINGS` | numbers of tokens that are used as text |
| `FIELDS` | pairs of a name and a value |
| `FIELDSETS` | lists of fields, each closed by −1 |
| `PATHS` | the tree of prims and attributes |
| `SPECS` | for each path the list of its fields and what kind of thing it is |

**Values.** A value takes 64 bits. The lower 48 are the value itself or its place in the file. The next 8 give the type. Bit 63 marks a list, bit 62 a value that is stored right here, bit 61 packed data, and bit 60 changes to a list.

**Packing.** Text and lists are packed with LZ4. One byte in front tells the number of pieces; 0 means a single piece without a length of its own. Whole numbers are first turned into the difference to the one before. The packed data then has the most common difference, two bits for each number, and the differences that need to be stored. The two bits mean: 0 the common difference, 1 a difference with 8 bits, 2 with 16, 3 with 32.

**Paths.** Three lists: the number of the path, the number of its name (negative for an attribute) and a jump. A jump above 0 says that a child comes next and that the next brother is that many places further on. 0 means only a brother, −1 only a child, −2 neither.

**Package.** The files in the zip archive are neither packed nor encrypted, and the data of each starts at a multiple of 64 bytes. The first file is the scene to open. USD files, pictures (PNG, JPEG, OpenEXR, AVIF) and sound (M4A, MP3, WAV) are allowed.

## Open questions and notes

- The text form is only touched on here; its grammar was not compared.
- TinyUSDZ was written by others, but its decoder for whole numbers is a copy of Pixar's. It is no independent check of that part.

## Sources

- Date: <https://en.wikipedia.org/wiki/Universal_Scene_Description>
- [crateFile.h](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/crateFile.h)
- [crateFile.cpp](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/crateFile.cpp)
- [crateDataTypes.h](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/crateDataTypes.h)
- [integerCoding.cpp](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/integerCoding.cpp)
- [fastCompression.cpp](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/base/tf/fastCompression.cpp)
- [usdaFileFormat.cpp](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/pxr/usd/sdf/usdaFileFormat.cpp)
- [spec_usdz.rst](https://github.com/PixarAnimationStudios/OpenUSD/blob/3d49ffee96f05243d9958512fc414b4f28c81cd2/docs/spec_usdz.rst)
- [crate-reader.cc](https://github.com/lighttransport/tinyusdz/blob/699f5641c20ecc7b6f4f38d1cc2b31d0c482a61a/src/legacy/crate-reader.cc)
- [crate-format.hh](https://github.com/lighttransport/tinyusdz/blob/699f5641c20ecc7b6f4f38d1cc2b31d0c482a61a/src/legacy/crate-format.hh)
- [Up axis](https://openusd.org/release/api/group___usd_geom_up_axis__group.html)
- [linear units](https://openusd.org/release/api/group___usd_geom_linear_units__group.html)
