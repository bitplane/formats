---
id: photofantasy-fsy
name: "PhotoFantasy FSY"
also_known_as: []
kinds: ["raster"]
extensions: ["fsy"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1998"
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

# PhotoFantasy FSY

A picture file that XnView calls "PhotoFantasy Image". According to PNGCrushCS it is a plain JPEG with another extension.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: not stated; "the bytes are a plain JFIF"; it names Photodex CompuPic, not PhotoFantasy, as the writer; own claims: written files checked with ImageMagick, XnView, IrfanView, ffmpeg |
| XnView | NConvert lists it as "PhotoFantasy Image" |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://www.xnview.com/en/nconvert/>

## Samples

None recorded yet.

## Original software

- PhotoFantasy 1.0 by ArcSoft, on discs of [1997](https://archive.org/details/arc-soft-photo-fantasy-win-1997) (Windows 3.1x, 95 or NT) and [1998](https://archive.org/details/arcsoft_980515)
- CompuPic by Photodex: [1.52](https://archive.org/details/cpic_20250707) for Windows 3.1, [5.0](https://archive.org/details/cpic5_zip) and [Pro 5.0](https://archive.org/details/cpicpro5_zip) (2000), and [a download of 2003](https://archive.org/details/tucows_9117_CompuPic)

None of them was opened for this page. The lists of contents show no `.fsy` file, so they don't settle which program writes it.

## Related formats

- [JPEG](../j/jpeg.md)

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS says these files come from Photodex CompuPic, not from a program called PhotoFantasy. Neither claim could be checked. File-extension sites repeat the PhotoFantasy name without a source.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Jpeg`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Jpeg)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 336
