---
id: dexxa-tiff
name: "Dexxa TIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["tif"]
mime_types: []
platforms: ["DOS"]
developers: ["Logitech", "Dexxa International"]
first_released: "~1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Dexxa TIFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["specification"]
---

# Dexxa TIFF

This article describes an unusual variant of [TIFF](../t/tiff.md) that is the native color image format of RainBow Paint, PaintShow, PaintShow Plus, and possibly Paint It!. These are names of different versions of a paint program for DOS by Dexxa International and/or Logitech. The software was sometimes packaged with Logitech/Dexxa mice.

The software includes TIF2PCX.EXE, a utility to convert the format to [PCX](../p/pcx.md).

## How to recognise it

Not recorded yet.

## Versions and variants

The picture mode depends on how the program was started (see below).

| Program | Date | Source |
|---|---|---|
| PaintShow 1.1 (Logitech) | 1987 | [WinWorld](https://winworldpc.com/product/paintshow-plus/1x) |
| PaintShow Plus 2.x (Logitech), RainBow Paint 2.2 (Dexxa) | not found | ArchiveTeam wiki |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: also the 16-colour kind, which normal TIFF readers get wrong |
| Pillow, ImageMagick, image-rs | only as ordinary TIFF: fits the black-and-white files, not the 16-colour ones |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [A blog post about Paint It! and RainBow Paint](https://exvideogiocatore.blogspot.com/2021/01/laboratorio-di-estetica-vaporwave-con.html) (in Italian)

## Samples

- Some example files are included with PaintShow 1.1, and PaintShow Plus 2.0-2.1.

## Original software

- [PaintShow 1.1](https://archive.org/details/PAINTSHOW_Version_1.1) and [PaintShow 1.x](https://winworldpc.com/product/paintshow-plus/1x), Logitech; write the format
- [PaintShow Plus 2.0](https://vetusware.com/download/PaintShow%20Plus%202.0%202.0/?id=8374) and [2.x](https://winworldpc.com/product/paintshow-plus/2x), Logitech
- [RainBow Paint 2.2](https://archive.org/details/paint_20201126), Dexxa

## Related formats

- [TIFF](../t/tiff.md): the format it departs from

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

RainBow Paint is not to be confused with [Rainbow Painter](../r/rainbow-painter.md).

### Format details

The color mode can be selected by setting an environment variable prior to running the software. For example:
- "`SET GRAFMODE=VGACOL`" - 16-color
- "`SET GRAFMODE=CGACOL`" - 4-color
- "`SET GRAFMODE=VGABW`" - black and white

#### 16-color images

The 16-color format is not compatible with standard TIFF (at least not TIFF revision 4 or higher).

The image is labeled as RGB color, but in fact is palette color. The default 16-color PC/CGA palette is used, and is not stored in the file. (Note that some versions of the software predate TIFF 5.0, which introduced support for palette color.)

The image is labeled as planar, 4 samples/pixel, and usually 1 bit/sample, though 4 bits/sample is also possible (e.g. TRAIN1.TIF included with PaintShow 1.1).

#### 4-color images

4-color images appear to use a reasonably standard grayscale TIFF format, interpreted in a nonstandard way. This might depend on the type of compression selected.

#### Black and white images

Bi-level black and white images use a standard TIFF format.

## Open questions and notes

Listed from what the readers support; no such file was opened.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Dexxa_TIFF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dexxa_TIFF), CC0
- [WinWorld: PaintShow Plus](https://winworldpc.com/product/paintshow-plus/1x)
