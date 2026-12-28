---
id: photoframe-frm
name: "PhotoFrame FRM"
also_known_as: []
kinds: ["raster"]
extensions: ["frm"]
mime_types: []
platforms: []
developers: []
first_released: "<=1998"
date_basis: "sourced limit: the first guide to Extensis PhotoFrame, if this is the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "specification", "samples", "developer"]
---

# PhotoFrame FRM

A picture file that XnView calls "PhotoFrame". It is probably a frame for Extensis PhotoFrame, an add-on for Photoshop that puts frames around pictures. According to PNGCrushCS it is a JPEG or PNG file with another extension.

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

- Extensis PhotoFrame on the [Extensis CD of July 1998](https://archive.org/details/extensis-cd-nacd-v26-july-1998) (folder `phfrm1`)
- PhotoFrame 2.0 in [Extensis tools for Photoshop](https://archive.org/details/extensis-tools-for-photoshop) (2001)

None of them was opened for this page.

## Related formats

- [JPEG](../j/jpeg.md) and [PNG](../p/png.md)

## Technical specification

Not written yet.

## Open questions and notes

- Which program wrote these files was not found. TrID has many `.frm` definitions, none of them for a picture frame.
- No file with the ending `.frm` is in the lists of contents of the two discs, so the link to Extensis rests on the name.

## Sources

- Date: [Extensis CD, July 1998](https://archive.org/details/extensis-cd-nacd-v26-july-1998), with a guide to PhotoFrame of 6 February 1998
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Jpeg`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Jpeg)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 337
- [Review of Extensis PhotoFrame 1.0, December 1998](https://archive.org/details/tulsa-io-port-articles-1998-12): users can make a frame from a JPEG file of their own, which fits what PNGCrushCS found
