---
id: multi-picture-format
name: "Multi-Picture Format"
also_known_as: []
kinds: ["raster"]
extensions: ["mpo", "jpg"]
mime_types: []
platforms: []
developers: ["Camera & Imaging Products Association"]
first_released: "2009"
date_basis: "sourced"
registry_ids:
  just_solve: "Multi-Picture Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions"]
---

# Multi-Picture Format

Multi-Picture Format (also known as MP, MPO, or Multi-Picture Object) is a multi-image extension of the [JPEG](../j/jpeg.md) image format. It is most often used for stereoscopic images, or as a way to include an unusually large thumbnail image. (Most JPEG thumbnail formats are limited to 64KB, but MP supports far larger thumbnails.)

An MP file contains two or more images in JPEG format. When viewed in a JPEG viewer that does not understand MP format, typically just one of the images will be displayed.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads |
| image-rs | only as a JPEG file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [CIPA DC-007-2009](http://www.cipa.jp/std/documents/e/DC-007_E.pdf)

## Samples

- <http://spiffsmpo.com/mpoGALLERY.html>
- [CMSoft 3D picture gallery](http://www.cmsoft.com.br/downloads/cmsoft-stereoscopic-picture-editor-converter/3d-picture-gallery/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

MP files are valid [JPEG](../j/jpeg.md) files, except that they have additional data after the EOI marker.

They contain a JPEG APP2 "MPF" segment. The data in this segment uses a format based on a generalization of [TIFF](../t/tiff.md) format.

## Open questions and notes

- ImageMagick shows the first picture and keeps the index as metadata

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Multi-Picture_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Multi-Picture_Format), CC0
- [im: `coders/jpeg.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/jpeg.c)
