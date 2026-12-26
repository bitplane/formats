---
id: spectralab-project
name: "SpectraLab project and workspace"
also_known_as: ["SLP", "SLW"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["slp", "slw"]
mime_types: ["application/json"]
platforms: ["Web"]
developers: ["Bedazzle"]
first_released: "2026"
date_basis: "sourced: the [repository](https://github.com/Bedazzle/SpectraLab) began in January 2026"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# SpectraLab project and workspace

SpectraLab is a picture editor for the ZX Spectrum that runs in a web browser. A project file (`.slp`) holds one picture with its layers. A workspace file (`.slw`) holds all open pictures and the settings of the editor.

## How to recognise it

Both are JSON text. A project has `version`, `format` and `layers` at the top level. A workspace has `"type": "workspace"` and `pictures`.

## Versions and variants

Projects have versions 1 to 3:

- 1 has one set of colours for the whole picture, in `attributes` at the top level, and no border.
- 2 adds the border to each layer.
- 3 has colours in each layer.

Workspaces are written as version 2, which adds `settings`.

## What opens it

| Program | What it does |
|---|---|
| [SpectraLab](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_editor.js) (JavaScript) | reads and writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpectraLab help](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/SPECTRALAB_HELP.md), on saving projects and workspaces
- [Source of the editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_editor.js), functions `saveProject`, `loadProject`, `saveWorkspace` and `loadWorkspace`

## Samples

None recorded yet.

## Original software

[SpectraLab](https://github.com/Bedazzle/SpectraLab), free.

## Related formats

- [SCR](../s/scr-zx-spectrum.md), [border screens](../b/border-screen.md) and [multicolour screens](../m/multicolor.md), which a project can hold
- [SpectraLab sprite sheet](../s/spectralab-sprite-sheet.md), which can be a part of both files
- [ZGS](../z/zgs-zx-graphics-script.md), from the same program

## Technical specification

Data of pictures are written in Base64.

**Project**

| Name | Contents |
|---|---|
| `version` | 3 |
| `format` | the kind of screen, for example `scr` |
| `fileName` | name of the picture |
| `width`, `height` | size in pixels |
| `hasBorder` | whether the picture has a border |
| `layers` | list, the background first |
| `spriteSheet` | sprites, if there are any; the same as in a sprite sheet file, without `type` and `version` |

**A layer**

| Name | Contents |
|---|---|
| `name`, `visible` | its name, and whether it is shown |
| `bitmap` | the pixels |
| `mask` | one byte for each pixel, 1 where the layer covers what is below |
| `attributes` | colours, if the kind of screen has them |
| `attributes2` | second half of the colours, only for BMC4 |
| `borderData` | the border, 4224 bytes |
| `borderMask` | one byte for each half of a border byte, 1 where the layer covers |

The layers are put together from the first to the last. The background covers everything, whatever its mask says. If it is hidden, its pixels count as 0. In a text screen, the pixels of the layers are not replaced but turned over.

What `bitmap` holds depends on the kind of screen:

| Kind | `bitmap` | `attributes` |
|---|---|---|
| SCR, ULA+, BSC, BSP | 6144 bytes in the order of the Spectrum's screen | 768 |
| BMC4 | the same | 768, and 768 in `attributes2` |
| IFL | the same | 3072 |
| MLT | the same | 6144 |
| GMX | 16,000 bytes, 80 in a row | 16,000 |
| text screen (SPECSCII) | 768 characters | 768 |
| colours only (53c) | 768 colour bytes; the mask then has one byte for each cell | none |
| ZX Spectrum Next pictures | one byte for each pixel, in rows | none |

**Workspace**

| Name | Contents |
|---|---|
| `version`, `type` | 2 and `workspace` |
| `activePictureIndex` | the picture on top |
| `pictures` | list of pictures |
| `settings` | palette, border colour, grids, filters and a picture to trace over |
| `spriteSheet` | as in a project |

A picture has `fileName`, `format`, `screenData` with the whole screen file, `layers` as above, and the state of the editor: zoom, place, ink, paper, tool and brush.

## Open questions and notes

- Some things that the editor keeps for a picture are not among the values that it writes for a project: palettes, the second picture of a Gigascreen layer, and the inverted cells of a text screen. No files have been opened to see what comes back.
- Still to find: the layouts of older versions of the workspace

## Sources

- [SpectraLab help](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/SPECTRALAB_HELP.md)
- [Source of the editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_editor.js)
