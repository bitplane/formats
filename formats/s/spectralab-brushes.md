---
id: spectralab-brushes
name: "SpectraLab brushes and border patterns"
also_known_as: ["SLB", "SLBC"]
kinds: ["raster"]
extensions: ["slb", "slbc"]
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

# SpectraLab brushes and border patterns

These two small files belong to SpectraLab, a picture editor for the ZX Spectrum. A `.slb` file is a set of brushes. A `.slbc` file is a set of striped patterns ("barcodes") for the border around the picture.

## How to recognise it

Both are JSON text and are lists, without any mark of the kind of file.

## Versions and variants

An older form of the brush file has a string in place of each object: a brush of 16 × 16 pixels in Base64.

## What opens it

| Program | What it does |
|---|---|
| [SpectraLab](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_editor.js) (JavaScript) | reads and writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpectraLab help](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/SPECTRALAB_HELP.md), on brushes and border patterns
- [Source of the editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_editor.js), functions `exportBrushesToFile`, `parseBrushArray`, `exportBarcodes` and `parseBarcodeArray`

## Samples

- [brushes.slb and barcodes.slbc](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/brushes) in the repository, the sets that the editor starts with.

## Original software

[SpectraLab](https://github.com/Bedazzle/SpectraLab), free.

## Related formats

- [SpectraLab project](../s/spectralab-project.md)
- [Border screens](../b/border-screen.md), for which the border patterns are made

## Technical specification

**Brushes.** The list has a place for each of 12 brushes. An empty place is `null`. A brush is an object:

| Name | Contents |
|---|---|
| `w`, `h` | width and height in pixels |
| `d` | pixels in Base64: rows from the top, each filled up to whole bytes, highest bit on the left |
| `m` | mask in the same layout, only if there is one. A pixel with a 0 bit is left out |

**Border patterns.** The list has up to eight objects:

| Name | Contents |
|---|---|
| `slot` | place, 0–7 |
| `width`, `height` | size in pixels. The width is a multiple of 8 |
| `colors` | colour numbers 0–7 in rows from the top, one for each 8 pixels of width. 255 leaves the border as it is |

## Open questions and notes

- The patterns use the border colours of the Spectrum, which have no bright form.

## Sources

- [SpectraLab help](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/SPECTRALAB_HELP.md)
- [Source of the editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_editor.js)
