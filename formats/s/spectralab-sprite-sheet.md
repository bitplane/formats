---
id: spectralab-sprite-sheet
name: "SpectraLab sprite sheet"
also_known_as: ["SLS"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["sls"]
mime_types: ["application/json"]
platforms: ["web browser"]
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
needs: []
---

# SpectraLab sprite sheet

A SpectraLab sprite sheet holds small moving pictures for games on the ZX Spectrum. Each sprite has one or more frames, with an optional mask and colours.

## How to recognise it

JSON text with `"type": "spectralab-sprites"`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SpectraLab](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/sprite_editor.js) (JavaScript) | reads and writes them, exports to assembler source, Nirvana tiles and other forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpectraLab help](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/SPECTRALAB_HELP.md), on the sprite editor
- [Source of the sprite editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/sprite_editor.js), functions `saveSpriteSheet` and `loadSpriteSheetData`

## Samples

None recorded yet.

## Original software

[SpectraLab](https://github.com/Bedazzle/SpectraLab), free.

## Related formats

- [SpectraLab project](../s/spectralab-project.md), which can hold the same sheet
- [Nirvana tiles](../n/nirvana-tiles-zx-spectrum.md), which the editor can write from a sheet

## Technical specification

At the top level are `type`, `version` (1), `name` and `sprites`.

**A sprite**

| Name | Contents |
|---|---|
| `name` | its name |
| `cellsW`, `cellsH` | size in units of 8 pixels |
| `mode` | `mono` without colours, `attr` with one colour byte for each 8 × 8 cell, `multicolour` with finer colours |
| `attrCellH` | height of a coloured cell in pixels, only for `multicolour`; 2 if it is missing |
| `frames` | list of frames |

**A frame**

| Name | Contents |
|---|---|
| `bitmap` | list of numbers 0–255. The rows run from the top, `cellsW` bytes each, highest bit on the left |
| `mask` | the same layout, or `null`. A set bit is a pixel that covers the background |
| `attrs` | colour bytes in rows from the top, `cellsW` in a row, or `null` |

A colour byte has the ink in bits 0–2, the paper in bits 3–5, bright in bit 6 and flash in bit 7. A sheet has no times for the frames.

## Open questions and notes

None recorded yet.

## Sources

- [SpectraLab help](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/SPECTRALAB_HELP.md)
- [Source of the sprite editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/sprite_editor.js)
