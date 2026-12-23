---
id: multi-picture-format
name: "Multi-Picture Format"
also_known_as: ["MPO", "Multi-Picture Object", "MPF", "CIPA DC-007"]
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
status: researched
needs: []
---

# Multi-Picture Format

A [JPEG](../j/jpeg.md) file with more than one picture inside. Cameras use it for 3D photos (one picture for each eye), for panoramas and for large previews. Programs that don't know it show the first picture. It is a standard of the Japanese camera makers' association CIPA.

## How to recognise it

Begins with `FF D8 FF`, like any JPEG file, and has a segment `APP2` that starts with `MPF` and a zero byte. The extension is `.mpo`, or `.jpg` when the first picture is a normal photo.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| DC-007-2009 | 2009 | First edition | [CIPA](https://www.cipa.jp/std/documents/e/DC-X007-KEY_E.pdf) |
| DC-007-2021 | 2021 | Not looked up | [CIPA](https://www.cipa.jp/e/std/std-sec.html) |
| DC-007-2025 | 2025 | Not looked up | [CIPA](https://www.cipa.jp/e/std/std-sec.html) |
| DC-007-2026 | August 2026 (translation) | Not looked up | [CIPA](https://www.cipa.jp/e/std/std-sec.html) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads every picture; writes files with several pictures |
| ImageMagick | reads the first picture and keeps the list as extra data |
| [abydos](http://snisurset.net/code/abydos/) | reads |
| image-rs and other JPEG readers | open it as an ordinary JPEG; the other pictures may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CIPA standards](https://www.cipa.jp/e/std/std-sec.html): DC-007 can be downloaded free of charge after agreeing to the terms
- [White paper on DC-007](https://www.cipa.jp/std/documents/e/DC-X007-KEY_E.pdf), a short introduction by CIPA

## Samples

- <http://spiffsmpo.com/mpoGALLERY.html> ([archived copy](https://web.archive.org/web/20210918220925/http://www.spiffsmpo.com/mpoGALLERY.html))
- [CMSoft 3D picture gallery](http://www.cmsoft.com.br/downloads/cmsoft-stereoscopic-picture-editor-converter/3d-picture-gallery/)

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the pictures themselves
- [TIFF](../t/tiff.md): the list of pictures is written in the same way
- [JPS](../j/jps.md): another way to keep 3D photos in a JPEG file

## Technical specification

The file is made of complete JPEG files, one after another. The first one has an `APP2` segment with a list in TIFF style. For each picture the list gives its kind, its length and where it begins. The kinds are:

- large preview, for a small screen or for full HD
- panorama
- pictures for 3D
- pictures from several angles

## Open questions and notes

- ImageMagick shows the first picture and keeps the index as metadata

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Multi-Picture_Format), CC0
- [im: `coders/jpeg.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/jpeg.c)
- Date: <https://www.cipa.jp/std/documents/e/DC-X007-KEY_E.pdf>
- <https://www.cipa.jp/e/std/std-sec.html>
