---
id: fractal-design-preview-bitmap
name: "Fractal Design preview bitmap"
also_known_as: ["Painter PIX", "PREVIEW.PIX"]
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Fractal Design"]
first_released: "<=1994"
date_basis: "sourced limit: files on the Painter 3 Extras CD; 1994-09"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fractalDesignPreviewBitmap"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Fractal Design preview bitmap

Small preview pictures saved by the programs of Fractal Design, the maker of Painter. This is the same format as [Painter PIX](../p/painter-pix.md): a file `PREVIEW.PIX` in a folder of pictures, with a thumbnail of each one.

## How to recognise it

Extension `.pix`. TrID's definition, from 4 files, has `00 00 01 00 00` at the start and `00 11 02 FF 0C 00` at offset 270. The second is the mark of a [PICT](../p/pict.md) picture of version 2. Its definition points to the ArchiveTeam page of Painter PIX.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/macrsrc.c) | its reader for Mac resource files writes out the `PICT` parts, which any PICT reader then opens |
| Fractal Design Painter (closed) | the program itself |

This comes from the source of deark. It was not tried.

## Documentation

- [Painter PIX](https://fileformats.archiveteam.org/wiki/Painter_PIX) at the ArchiveTeam wiki
- [Macintosh resource file](https://fileformats.archiveteam.org/wiki/Macintosh_resource_file) at the ArchiveTeam wiki: the outer layout

## Samples

- [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1) (1994, Windows and Mac): `PREVIEW.PIX` in 11 folders below [`GOODIES`](https://archive.org/download/fractaldesignpainter3extrascd_pa31d1/Fractal%20Design%20Painter%203%20Extras%20CD%20WIN-MAC%20%28PA-3.1-CD1%29%28Fractal%20Design%20Corporation%29%281994%29.iso/), 115 to 650 kB
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995): 7 files in the folders below `GOODIES/PHOTOS`
- [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997): 10 files, in `DOCUMENT/TUTORIAL` and the folders below `STUFF/PHOTOS`

## Original software

- [Fractal Design Painter 1.2](https://winworldpc.com/product/fractal-design-painter) (1992), Windows, at WinWorld
- [Painter 3](https://archive.org/details/fdp-2.0) (1994), Windows, an image of the installer
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995), Windows and Mac
- [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997), Windows and Mac, with its manual as a PDF
- [Painter 6](https://archive.org/details/painter-6) and later versions, by MetaCreations and then Corel

None of them was opened for this page.

## Related formats

- [Painter PIX](../p/painter-pix.md): the same format, under the name that the ArchiveTeam wiki uses
- [PICT](../p/pict.md): the pictures inside

## Technical specification

The outer layout is that of a Mac resource file: four numbers of 4 bytes with the high byte first, for the start of the data (256), the start of the map, and the length of each. `GOODIES/STOKPHOT/PEOPLE/PREVIEW.PIX` from the Painter 3 Extras CD agrees with it. It holds 4 parts of the kind `PICT` and nothing else.

## Open questions and notes

None recorded yet.

## Sources

- Date: the files on the [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1) are dated from 21 September 1994
- [ArchiveTeam wiki, Painter PIX](https://fileformats.archiveteam.org/wiki/Painter_PIX)
- [deark, `modules/macrsrc.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/macrsrc.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Fractal Design Preview bitmap)
- <https://archive.org/details/fdp-2.0>
