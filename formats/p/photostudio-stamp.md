---
id: photostudio-stamp
name: "PhotoStudio Stamp"
also_known_as: []
kinds: ["raster"]
extensions: ["stm"]
mime_types: []
platforms: ["Windows"]
developers: ["ArcSoft"]
first_released: "<=1996"
date_basis: "sourced limit: the disc of PhotoStudio 2.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "specification"]
---

# PhotoStudio Stamp

A stamp of ArcSoft PhotoStudio, a paint program: a small picture to put into other pictures. XnView calls the files "PhotoStudio Stamp". According to PNGCrushCS it is a Windows BMP file with another extension.

## How to recognise it

The ending is `.stm`. If the files are Windows bitmaps, as PNGCrushCS says, they start with `BM`.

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

- Eight stamps in the folder `PSTUDIO/STAMPS` of the disc of [ArcSoft PhotoStudio 2.0](https://archive.org/details/arc-soft-photo-studio-win-1996), such as `BUTTFLY.STM`

## Original software

- [ArcSoft PhotoStudio 1.5 SE](https://archive.org/details/arc-soft-photo-studio-1.5-for-windows-se-1995) (1995) for Windows, one floppy disk
- [ArcSoft PhotoStudio 2.0](https://archive.org/details/arc-soft-photo-studio-win-1996) (1996) for Windows 3.1, 95 and NT

None of them was opened for this page.

## Related formats

- [BMP](../b/bmp.md)
- [PSF (PhotoStudio)](../p/psf-photostudio.md): the pictures of the same program

## Technical specification

Not written yet.

## Open questions and notes

- PhotoStudio 5.5 has no `.stm` files any more. Its stamps are in files with the ending `.abm`, see [Arcsoft Album/Slide Show](../a/arcsoft-album-slide-show.md)

## Sources

- Date: the listing of the disc of [ArcSoft PhotoStudio 2.0](https://archive.org/details/arc-soft-photo-studio-win-1996). The disc is of 1996, and the oldest of its stamps of June 1994
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Bmp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 339
