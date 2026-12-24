---
id: texturecraft-tcraft
name: "TextureCraft project"
also_known_as: []
kinds: ["texture"]
extensions: ["tcraft"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "FreeBSD", "web browser"]
developers: ["Storytold (ArtCraft)"]
first_released: "2026"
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

# TextureCraft project

The project format of TextureCraft, an open program for painting on 3D models. A file is a ZIP archive with the description of the layers in JSON, the 3D model, and the painted pixels in tiles of 64×64 with 16 bits per sample.

## How to recognise it

A ZIP archive whose first entry is `project.json`, with a `format_version`. The pixel entries begin with `TCTX`.

## Versions and variants

`format_version` goes up to 4. Version 3 marks projects whose baked bent normals follow the surface; version 4 marks projects in which the program laid out the surface again (`uv_layout.bin`).

## What opens it

| Program | What it does |
|---|---|
| [TextureCraft](https://github.com/storytold/texturecraft) (Rust) | reads and writes; public source |
| [QuickLook](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs) (Windows) | shows the small picture stored in the file; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The shared library for the pixel entries](https://github.com/storytold/craft-libs/blob/d5f41a7f3e67c4c87d17b7fdf90f59761b27c978/crates/tcraft/src/lib.rs): head, tiles and baked maps. The repository has instructions for AI assistants (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one.
- [TextureCraft's reader and writer](https://github.com/storytold/texturecraft/blob/a05b554834badcc130d277a89924712728eb3d25/crates/formats/src/project_file/mod.rs): the entries and their order.
- [TextureCraft's project](https://github.com/storytold/texturecraft/blob/a05b554834badcc130d277a89924712728eb3d25/crates/core/src/project.rs) and [its channels](https://github.com/storytold/texturecraft/blob/a05b554834badcc130d277a89924712728eb3d25/crates/core/src/channel.rs): every field.
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs): takes only the finished picture out of the archive. This repository has a file for AI agents (`AGENTS.md`), and some commits are marked as written with one.

## Samples

None recorded yet.

## Original software

- [TextureCraft on GitHub](https://github.com/storytold/texturecraft), Apache licence.

## Related formats

- [PhotoCraft project](../p/photocraft-pcraft.md), [MaterialCraft package](../m/materialcraft-mcraft.md): by the same makers.

## Technical specification

Numbers have the low byte first.

**Entries of the archive**, in this order:

| Entry | Content |
|---|---|
| `project.json` | the project |
| `paint_strokes.json` | the brush strokes, so that they can be painted again; optional |
| `mesh.<ending>` | the 3D model as it was imported; missing for a built-in model |
| `uv_layout.bin` | the new layout of the surface; only if the program made one |
| `highpoly/`, `cage/` | further models for baking |
| `bake_paint/<set>_cage.bin`, `<set>_skew.bin` | painted settings for baking, one value per pixel |
| `pixels/layer_<number>_<channel>.bin` | the painted pixels of one layer in one channel |
| `pixels/mask_<number>.bin` | a mask |
| `baked/<set>_<map>.bin` | a baked map |
| `thumbnail.png` | a small picture; not packed |
| `resources/` | imported pictures and other files, with their original bytes; not packed |

**Head of a pixel entry**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TCTX` |
| 4 | 4 | version, 1 |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | samples per pixel, 1 to 4 |
| 20 | 4 | number of tiles; 0 for a baked map |

**Tiles.** Each tile has its column and its row (4 bytes each, counted in tiles from the upper left) and then 64×64 pixels, row by row from the top. The samples of a pixel stand next to each other, 16 bits each. Tiles at the right and lower edge are complete too; what lies outside the picture is not used. Tiles that are missing are zero everywhere. No tile may occur twice, and nothing may follow the last one.

**Baked map.** After the head come all pixels without tiles, each sample a 32-bit floating-point number.

**`uv_layout.bin`.** `TCUV`, the version 1, the number of triangle corners, then for each corner two 32-bit floating-point numbers with its place in the texture.

**Project.** `project.json` has the name, the model, the kind of normal map, the texture sets, the layers, the display and the cameras. A texture set is a square with a side between 128 and 8,192, a power of two. If the model uses several tiles of the surface (UDIM), one picture holds all of them, with the lowest column of the highest row at the upper left. The channels include base colour, metallic, roughness, normal, height, emissive and opacity.

## Open questions and notes

- The program is from 2026 and still changing, so the fields may change too.

## Sources

- [The shared library for the pixel entries](https://github.com/storytold/craft-libs/blob/d5f41a7f3e67c4c87d17b7fdf90f59761b27c978/crates/tcraft/src/lib.rs)
- [TextureCraft's reader and writer](https://github.com/storytold/texturecraft/blob/a05b554834badcc130d277a89924712728eb3d25/crates/formats/src/project_file/mod.rs)
- [TextureCraft's project](https://github.com/storytold/texturecraft/blob/a05b554834badcc130d277a89924712728eb3d25/crates/core/src/project.rs)
- [its channels](https://github.com/storytold/texturecraft/blob/a05b554834badcc130d277a89924712728eb3d25/crates/core/src/channel.rs)
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs)
