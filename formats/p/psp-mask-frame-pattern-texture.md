---
id: psp-mask-frame-pattern-texture
name: "PSP mask / frame / pattern / texture"
also_known_as: []
kinds: ["raster"]
extensions: ["pspmask", "pspframe", "pat", "tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Jasc Software, later Corel"]
first_released: "~1998"
date_basis: "estimate, with a sourced limit of >=1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: researched
needs: ["date", "samples"]
---

# PSP mask / frame / pattern / texture

Masks, picture frames, patterns and textures saved by Paint Shop Pro, a picture editor for Windows. They use the same layout as its ordinary pictures.

## How to recognise it

Begins `Paint Shop Pro Image File`, says PNGCrushCS. The extension tells what the file is for.

## Versions and variants

The versions are those of [PaintShop Pro](../p/paintshop-pro.md) pictures.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: not stated; PaintShop Pro's own container; version 3 files refused for want of a sample; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: `PspFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Psp/PspFile.cs), which explains that these files share one layout
- The [PaintShop Pro](../p/paintshop-pro.md) page links to the published layout

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PaintShop Pro](../p/paintshop-pro.md): the same format

## Technical specification

See [PaintShop Pro](../p/paintshop-pro.md). According to PNGCrushCS, an extra block beside the picture tells what the file is for. It names the older short extensions `.pfr` for frames, `.msk` for masks and `.tex` for textures.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PaintShop_Pro>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Psp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Psp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 325
