---
id: catsystem-atx
name: "CatSystem2 for Unity ATX"
also_known_as: ["ATX/CS2"]
kinds: ["raster", "texture"]
extensions: ["atx"]
mime_types: []
platforms: ["Windows"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# CatSystem2 for Unity ATX

A picture from the version of the visual novel engine CatSystem2 that runs on Unity. It is a ZIP file with one or more textures and a list that says how to put the picture together from pieces of them.

## How to recognise it

A ZIP file that holds `atlas.pb` or `atlas.json` and files with names like `tex0.png`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | puts the first picture of the list together |
| [GameEngineTools](https://github.com/rewjx/GameEngineTools) | takes the pictures out and builds new files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageATX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Experimental/CatSystem/ImageATX.cs): finding the files and copying the pieces
- [GameEngineTools, `LayoutInfo.cs`](https://github.com/rewjx/GameEngineTools/blob/c69598f9220b7c764dcfdded865d1c7cd5c5e031/CatSystem2/CatSystem2Tools/AtxImage/LayoutInfo.cs): all fields of the list and their numbers
- [GameEngineTools, `ExportAtx.cs`](https://github.com/rewjx/GameEngineTools/blob/c69598f9220b7c764dcfdded865d1c7cd5c5e031/CatSystem2/CatSystem2Tools/AtxImage/ExportAtx.cs): how the pictures are taken out

## Samples

None recorded yet.

## Original software

The version of the engine for Unity was not found. The Internet Archive has [CatSystem2 3.01 and 4.01](https://archive.org/details/catsystem2) (Windows, 2016), whose lists name no `.atx` file. It was not opened for this page. The maker's site refuses automated readers.

## Related formats

- [CatSystem2 HG-3](../c/catsystem-hg3.md): the picture format of the engine on Windows

## Technical specification

The ZIP file holds:

- **`tex` and a number, with the ending `.png`, `.jpg` or `.webp`:** the textures
- **`atlas.pb` or `atlas.json`:** the list. The first is in the form of Protocol Buffers, the second is JSON with the same fields

The numbers are those of the fields in Protocol Buffers.

| Part of the list | Fields |
|---|---|
| the whole | 1 `Canvas`, 2 `Block` (one for each picture) |
| `Canvas` | 1 `Width`, 2 `Height` |
| `Block` | 1 `filename`, 2 `filenameOld`, 3 `id`, 4 `anchorX`, 5 `anchorY`, 6 `width`, 7 `height`, 8 `offsetX`, 9 `offsetY`, 10 `priority`, 11 `Mesh` (one for each piece), 12 `Attribute` |
| `Mesh` | 1 `texNo`, 2 `offsetX`, 3 `offsetY`, 4 `srcOffsetX`, 5 `srcOffsetY`, 6 `texU1`, 7 `texV1`, 8 `texU2`, 9 `texV2`, 10 `viewX`, 11 `viewY`, 12 `width`, 13 `height` |
| `Attribute` | 1 `id`, 2 `x`, 3 `y`, 4 `width`, 5 `height`, 6 `color` |

`filename` and `filenameOld` are text. The numbers in `Canvas` and `Attribute`, both `id` fields, `priority` and `texNo` are whole; the rest are floating point.

A piece of `width` x `height` pixels lies at `viewX`, `viewY` in the texture with the number `texNo`. It goes to `srcOffsetX`, `srcOffsetY` in the picture.

## Open questions and notes

- GARbro reads the list as JSON only. GameEngineTools looks for `atlas.pb` first.
- GARbro's list has one more field in a `Block`, `blend`.

## Sources

- Date: no source
- [GARbro, `ImageATX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Experimental/CatSystem/ImageATX.cs)
- [GameEngineTools, `LayoutInfo.cs`](https://github.com/rewjx/GameEngineTools/blob/c69598f9220b7c764dcfdded865d1c7cd5c5e031/CatSystem2/CatSystem2Tools/AtxImage/LayoutInfo.cs)
- [GameEngineTools, `ExportAtx.cs`](https://github.com/rewjx/GameEngineTools/blob/c69598f9220b7c764dcfdded865d1c7cd5c5e031/CatSystem2/CatSystem2Tools/AtxImage/ExportAtx.cs)
