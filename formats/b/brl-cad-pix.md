---
id: brl-cad-pix
name: "BRL-CAD pix and bw"
also_known_as: ["PIX", "BW"]
kinds: ["raster"]
extensions: ["pix", "bw"]
mime_types: []
platforms: ["Unix", "Linux", "Windows", "Classic Mac OS"]
developers: ["US Army Ballistic Research Laboratory"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# BRL-CAD pix and bw

Raw pictures from BRL-CAD, the solid modelling system of the US Army's Ballistic Research Laboratory. A `.pix` file has three bytes per pixel, a `.bw` file one. Neither says how large the picture is.

## How to recognise it

There is no header and nothing to recognise it by, apart from the extension and the length. Most pictures are square, so the length is three times a square number for `.pix`, or a square number for `.bw`.

## Versions and variants

| Kind | Pixel |
|---|---|
| `.pix` | red, green and blue, one byte each |
| `.bw` | one byte of grey |

## What opens it

| Program | What it does |
|---|---|
| [BRL-CAD](https://brlcad.org/) (open source) | shows, converts, scales and turns both kinds with small programs such as `pix-fb`, `pix-bw`, `bw-pix` and `pixscale` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BRL-CAD manual: pix](http://cd.textfiles.com/graphics16000/FORMATS/BRL/BRL_CDPX.5): the colour kind
- [BRL-CAD manual: bw](http://cd.textfiles.com/graphics16000/FORMATS/BRL/BRL_CDBW.5): the grey kind
- [PIX.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FBRL%2FPIX.TXT) and [BW.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FBRL%2FBW.TXT): manual pages of the colour form and the grey form, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

- [BRL-CAD](https://brlcad.org/), open source since 2004

## Related formats

Many other formats use the extension `.pix` and have nothing to do with this one, for example [Alias PIX](../a/alias-pix.md), [BRender PIX](../b/brender-pix.md) and [Inset PIX](../i/inset-pix.md). `.bw` is also used by [SGI images](../s/sgi-image-file-format.md), which do have a header.

## Technical specification

The file holds only pixels. The first is the lower left one. They run from left to right, and the rows from bottom to top.

In a `.pix` file each pixel is a byte of red, one of green and one of blue. In a `.bw` file it is one byte, from 0 for black to 255 for white. There is no palette and no compression.

The width has to be known. By custom pictures are square, most often 512 × 512 or 1024 × 1024. For other sizes the width is often put in the file name.

## Open questions and notes

None recorded yet.

## Sources

- Date: [BRL-CAD manual: bw](http://cd.textfiles.com/graphics16000/FORMATS/BRL/BRL_CDBW.5), mailed on 14 March 1991. The format is older by an unknown time
- [BRL-CAD manual: pix](http://cd.textfiles.com/graphics16000/FORMATS/BRL/BRL_CDPX.5)
- [Wikipedia: BRL-CAD](https://en.wikipedia.org/wiki/BRL-CAD) (maker)
- [BRL-CAD](https://brlcad.org/) (systems, year of the open release)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
