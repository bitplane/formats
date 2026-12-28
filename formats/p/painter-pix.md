---
id: painter-pix
name: "Painter PIX"
also_known_as: ["PREVIEW.PIX", "Fractal Design preview bitmap"]
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Fractal Design"]
first_released: ">=1991"
date_basis: "sourced limit: Painter was first published in 1991"
registry_ids:
  just_solve: "Painter PIX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Painter PIX

`PREVIEW.PIX` is a file that early versions of [Painter](../p/painter-riff.md) made in a folder of pictures, holding a thumbnail of each one. Painter showed the thumbnail when opening a file ([CGSociety forum](http://forums.cgsociety.org/t/how-to-preview-painter-files/1017453/3) (dead link, no archived copy found), by way of the ArchiveTeam wiki).

## How to recognise it

The file is always called `PREVIEW.PIX`. It starts with `00 00 01 00 00`, as Mac resource files often do. TrID, from 4 files, also has `00 11 02 FF 0C 00` at offset 270, the mark of a [PICT](../p/pict.md) of version 2.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/macrsrc.c) | its reader for Mac resource files writes out the `PICT` parts |
| Macintosh resource and PICT readers | unpacks the pictures inside: thumbnails stored as PICT resources |

This comes from the source of deark and the ArchiveTeam wiki. It was not tried.

## Documentation

- [Painter PIX](https://fileformats.archiveteam.org/wiki/Painter_PIX) at the ArchiveTeam wiki
- [Macintosh resource file](https://fileformats.archiveteam.org/wiki/Macintosh_resource_file) at the ArchiveTeam wiki: the outer layout

## Samples

- [Painter 4](https://archive.org/details/PAINTER4CD) → [GOODIES/PHOTOS/HISTORY/PREVIEW.PIX](https://archive.org/download/PAINTER4CD/PAINTER4CD.iso/GOODIES%2FPHOTOS%2FHISTORY%2FPREVIEW.PIX)
- [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1) (1994, Windows and Mac): `PREVIEW.PIX` in 11 folders below [`GOODIES`](https://archive.org/download/fractaldesignpainter3extrascd_pa31d1/Fractal%20Design%20Painter%203%20Extras%20CD%20WIN-MAC%20%28PA-3.1-CD1%29%28Fractal%20Design%20Corporation%29%281994%29.iso/), 115 to 650 kB
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995): 7 files in the folders below `GOODIES/PHOTOS`
- [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997): 10 files, in `DOCUMENT/TUTORIAL` and the folders below `STUFF/PHOTOS`

## Original software

- Painter wrote these files. Painter 4 is on [archive.org](https://archive.org/details/PAINTER4CD).

## Related formats

- [Painter RIFF](../p/painter-riff.md): the pictures the thumbnails stand for
- [PICT](../p/pict.md): how each thumbnail is stored

## Technical specification

What the ArchiveTeam wiki says:

### File Information

PREVIEW.PIX files appear to use [Macintosh resource file](https://fileformats.archiveteam.org/wiki/Macintosh_resource_file) format as a container format. Thumbnails appear to be stored as resources in [PICT](../p/pict.md) format.

### Checked with a file

The outer layout is that of a Mac resource file: four numbers of 4 bytes with the high byte first, for the start of the data (256), the start of the map, and the length of each. `GOODIES/STOKPHOT/PEOPLE/PREVIEW.PIX` from the Painter 3 Extras CD agrees with it. It holds 4 parts of the kind `PICT` and nothing else.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Corel_Painter>; the ArchiveTeam wiki gives 1990
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Painter_PIX), CC0
- <https://archive.org/details/PAINTER4CD>
- [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1)
- [deark, `modules/macrsrc.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/macrsrc.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Fractal Design Preview bitmap)
