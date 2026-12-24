---
id: magicavoxel-vox
name: "MagicaVoxel VOX"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["vox"]
mime_types: []
platforms: []
developers: ["ephtracy"]
first_released: "<=2016"
date_basis: "sourced; date of the published description"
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

# MagicaVoxel VOX

A 3D model made of small coloured cubes ("voxels"), from MagicaVoxel, an editor by ephtracy. It describes a solid shape and not a flat picture.

## How to recognise it

Begins with `VOX ` (with a space), then a version number, which is 150 in the published description. The extension is `.vox`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Basic | by 18 October 2016 | Models and a palette | [ephtracy](https://github.com/ephtracy/voxel-model/blob/3bff8feaa7d94a6237f2c07dc4ca3c3d268ef06c/MagicaVoxel-file-format-vox.txt) |
| Extended | not found | Adds scenes, layers, materials, cameras and colour names. The palette is always stored | [ephtracy](https://github.com/ephtracy/voxel-model/blob/3bff8feaa7d94a6237f2c07dc4ca3c3d268ef06c/MagicaVoxel-file-format-vox-extension.txt) |

## What opens it

| Program | What it does |
|---|---|
| MagicaVoxel | the original program |
| [ogt_vox](https://github.com/jpaver/opengametools) (C++) | loads whole scenes |
| [dot_vox](https://github.com/dust-engine/dot_vox) (Rust) | reads the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MagicaVoxel .vox file format](https://github.com/ephtracy/voxel-model/blob/3bff8feaa7d94a6237f2c07dc4ca3c3d268ef06c/MagicaVoxel-file-format-vox.txt), by the program's author
- [Its extension](https://github.com/ephtracy/voxel-model/blob/3bff8feaa7d94a6237f2c07dc4ca3c3d268ef06c/MagicaVoxel-file-format-vox-extension.txt)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Little-endian. After `VOX ` and the version comes one chunk called `MAIN`, which holds all the others. Each chunk has a four-letter name, the length of its content, the length of the chunks inside it, and then both.

| Chunk | Meaning |
|---|---|
| `PACK` | number of models, if there are several (old files) |
| `SIZE` | size of a model in three directions; the third is up |
| `XYZI` | number of cubes, then four bytes for each: position and colour number |
| `RGBA` | palette of 256 colours of 4 bytes (red, green, blue, alpha), where the first entry is colour 1, not 0 |
| `nTRN`, `nGRP`, `nSHP` | how the models are placed in a scene |
| `MATL` | materials, such as metal or glass |
| `LAYR`, `rOBJ`, `rCAM`, `NOTE`, `IMAP` | layers, drawing settings, cameras, colour names, order of the palette |

## Open questions and notes

- The program's website could not be reached, so its first release date was not checked.

## Sources

- <https://github.com/dust-engine/dot_vox>
- Date: [MagicaVoxel .vox file format](https://github.com/ephtracy/voxel-model/blob/3bff8feaa7d94a6237f2c07dc4ca3c3d268ef06c/MagicaVoxel-file-format-vox.txt)
- [Its extension](https://github.com/ephtracy/voxel-model/blob/3bff8feaa7d94a6237f2c07dc4ca3c3d268ef06c/MagicaVoxel-file-format-vox-extension.txt)
- <https://github.com/jpaver/opengametools>
