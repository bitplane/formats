---
id: photoframe-frm
name: "PhotoFrame FRM"
also_known_as: []
kinds: ["raster"]
extensions: ["frm"]
mime_types: []
platforms: []
developers: []
first_released: "~1999"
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

# PhotoFrame FRM

A picture file that XnView calls "PhotoFrame". According to PNGCrushCS it is a JPEG or PNG file with another extension.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; a JPEG under another extension, as XnView reads it; own claims: written files checked with ImageMagick, XnView, IrfanView, ffmpeg |
| XnView | NConvert lists it as "PhotoFrame" |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://www.xnview.com/en/nconvert/>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md) and [PNG](../p/png.md)

## Technical specification

Not written yet.

## Open questions and notes

- Which program wrote these files was not found. TrID has many `.frm` definitions, none of them for a picture frame.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Jpeg`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Jpeg)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 337
