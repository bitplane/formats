---
id: photostudio-stamp
name: "PhotoStudio Stamp"
also_known_as: []
kinds: ["raster"]
extensions: ["stm"]
mime_types: []
platforms: []
developers: ["ArcSoft"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "specification", "samples"]
---

# PhotoStudio Stamp

A picture file that XnView calls "PhotoStudio Stamp". According to PNGCrushCS it is a Windows BMP file with another extension.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; a Windows bitmap under another extension, as XnView reads it; own claims: written files checked with ImageMagick, XnView, IrfanView, ffmpeg |
| XnView | NConvert lists it as "PhotoStudio Stamp" |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://www.xnview.com/en/nconvert/>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md)

## Technical specification

Not written yet.

## Open questions and notes

- PhotoStudio is a paint program by ArcSoft; that this file comes from it is an assumption from the name.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Bmp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 339
