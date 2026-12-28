---
id: polynomial-texture-map
name: "Polynomial Texture Map (PTM)"
also_known_as: ["PTM", "Reflectance Transformation Imaging"]
kinds: ["texture", "raster"]
extensions: ["ptm"]
mime_types: []
platforms: ["any"]
developers: ["Hewlett-Packard Laboratories"]
first_released: "<=2001"
date_basis: "sourced limit: version 1.2 of the specification; 2001-11"
registry_ids:
  just_solve: ""
  pronom: ["fmt/519"]
  wikidata: ["Q52230534"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Polynomial Texture Map (PTM)

A picture that can be lit from any side. For each pixel it holds a small formula that gives the brightness for each direction of the light. Such pictures are made from a row of photos with the lamp in another place each time. Museums use them to see scratches, brush strokes and worn writing. Tom Malzbender and Dan Gelb of HP Labs made it.

## How to recognise it

The file starts with the text line `PTM_1.2`. The next line starts with `PTM_FORMAT_`.

## Versions and variants

The second line names the way the pixels are stored:

| Name after `PTM_FORMAT_` | Bytes for each pixel | Content |
|---|---|---|
| `RGB` | 18 | a formula each for red, green and blue |
| `LRGB` | 9 | one formula for brightness, and a colour |
| `LUM` | 8 | YCrCb, with a formula for Y only |
| `PTM_LUT` | 4 or 5 | a colour, and the number of a formula in a table |
| `PTM_C_LUT` | 1 or 2 | number of an entry in a table that holds formulas and colours |
| `JPEG_RGB`, `JPEG_LRGB`, `JPEGLS_RGB`, `JPEGLS_LRGB` | varies | `RGB` or `LRGB`, packed as JPEG or JPEG-LS |

## What opens it

| Program | What it does |
|---|---|
| [PTMlib](https://cceh.github.io/rti/ptmlib.html) | reads and writes RGB, LUM, LRGB, JPEG_RGB and JPEG_LRGB |
| RTIViewer (Windows, macOS) | shows the pictures with a lamp that can be moved |
| PTM Viewer, Fitter and Builder, by HP | the first programs for it |

## Documentation

- [Library of Congress, FDD 487](https://loc.gov/preservation/digital/formats/fdd/fdd000487.shtml): long description
- [PTMlib](https://cceh.github.io/rti/ptmlib.html)
- [Specification of version 1.2](https://web.archive.org/web/20040306023516/http://www.hpl.hp.com:80/research/ptm/downloads/PtmFormat12.pdf), by Tom Malzbender and Dan Gelb, November 2001
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/polytm.trid.xml), from 6 files

## Samples

HP's samples, at the web archive:

- [`trilobite.ptm`](https://web.archive.org/web/20190822163359/https://www.hpl.hp.com/research/ptm/downloads/trilobite.ptm), [`fossil4.ptm`](https://web.archive.org/web/20190822163148/https://www.hpl.hp.com/research/ptm/downloads/fossil4.ptm), [`newspaper.ptm`](https://web.archive.org/web/20190822163245/https://www.hpl.hp.com/research/ptm/downloads/newspaper.ptm), [`pebbles.ptm`](https://web.archive.org/web/20190822163257/https://www.hpl.hp.com/research/ptm/downloads/pebbles.ptm), [`leaves.ptm`](https://web.archive.org/web/20190822163156/https://www.hpl.hp.com/research/ptm/downloads/leaves.ptm)
- [`ExtraSamples.zip`](https://web.archive.org/web/20190822163058/https://www.hpl.hp.com/research/ptm/downloads/ExtraSamples.zip)
- [`nonlightsamples.zip`](https://web.archive.org/web/20190822163440/https://www.hpl.hp.com/research/ptm/downloads/nonlightsamples.zip)

The Library of Congress names more pictures at [rtimage.us](https://rtimage.us/).

None of them was opened for this page.

## Original software

From HP, at the web archive:

- [Page of the PTM Viewer](https://web.archive.org/web/20190822162504/https://www.hpl.hp.com/research/ptm/downloads/ptm_viewer.htm)
- PTM Viewer for [Windows](https://web.archive.org/web/20190822162520/https://www.hpl.hp.com/research/ptm/downloads/PTMViewer.zip), [Linux](https://web.archive.org/web/20190822162532/https://www.hpl.hp.com/research/ptm/downloads/PTMviewer-ix86-linux.tar.gz) and [HP-UX](https://web.archive.org/web/20190822162544/https://www.hpl.hp.com/research/ptm/downloads/PTMviewer-HP-UX.tar.gz)
- PTM Fitter, which makes the files from photos, for [Windows](https://web.archive.org/web/20060919165651/http://www.hpl.hp.com:80/research/ptm/downloads/PTMFitter.zip), [Linux](https://web.archive.org/web/20060906104026/http://www.hpl.hp.com:80/research/ptm/downloads/PTMFitter-ix86-linux.tar.gz) and [HP-UX](https://web.archive.org/web/20060920122635/http://www.hpl.hp.com:80/research/ptm/downloads/PTMFitter-HP-UX.tar.gz)

None of the programs was opened for this page.

## Related formats

- [TIFF](../t/tiff.md): a usual home for the photos that such a picture is made from

## Technical specification

From HP's specification. The head is text, one thing on each line:

1. `PTM_1.2`
2. the name of the kind, such as `PTM_FORMAT_LRGB`
3. width and height
4. six floating-point numbers, the scale of each coefficient
5. six whole numbers, the bias of each coefficient

Then follow, one after another, if the kind has them:

6. `PTM_LUT` and `PTM_C_LUT`: the number of entries as text, then the table
7. `LUM`: 16 floating-point numbers as text, a matrix with which the colours are multiplied, column by column as OpenGL wants it
8. the pixels, or the packed data

Each coefficient is one byte. The program takes the bias away from it and multiplies it with the scale. With the direction of the light as Lu and Lv, the brightness is a0·Lu² + a1·Lv² + a2·Lu·Lv + a3·Lu + a4·Lv + a5.

The rows go from the bottom to the top. Numbers of two bytes have the low byte first. The order in the file:

| Kind | Order |
|---|---|
| `RGB` | the six coefficients of every pixel for red, then the same for green, then for blue |
| `LRGB` | the six coefficients of every pixel, then red, green and blue of every pixel |
| `LUM` | for each pixel six coefficients for Y, then Cr and Cb |
| `PTM_LUT` | the table with six coefficients for each entry; an entry number for every pixel; red, green and blue of every pixel |
| `PTM_C_LUT` | the table with six coefficients, red, green and blue for each entry; an entry number for every pixel |

An entry number has one byte if the table has 256 entries or fewer, otherwise two.

**Packed kinds.** Each coefficient or colour is a picture of its own: 18 for `RGB`, 9 for `LRGB`. Before them stand, as text:

1. a number for the packer: the quality from 20 to 100 for JPEG, the largest error for JPEG-LS (0 is lossless)
2. for each picture, what to do with the picture from which it was predicted, before it is used: 0 nothing, 1 turn the values round, 2 move it, or both added up
3. how far to move it, in halves of a pixel, first all x, then all y
4. the order in which to unpack them
5. for each, the number of the picture from which it was predicted, or −1
6. for each, its packed size
7. for each, the size of its corrections

After each packed picture stand its corrections, 5 bytes each: the place of the pixel, high byte first and counted from the top left, and the right value.

The file has no place for information about the object or the photographer.

## Open questions and notes

- The Library of Congress gives other sizes for `LUM`, `PTM_LUT` and `PTM_C_LUT`, and it has the two kinds with a table the other way round. This page follows the specification.

## Sources

- [Library of Congress, FDD 487](https://loc.gov/preservation/digital/formats/fdd/fdd000487.shtml)
- [PTMlib](https://cceh.github.io/rti/ptmlib.html)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/polytm.trid.xml)
- [Specification of version 1.2](https://web.archive.org/web/20040306023516/http://www.hpl.hp.com:80/research/ptm/downloads/PtmFormat12.pdf)
- [Page of the PTM Viewer](https://web.archive.org/web/20190822162504/https://www.hpl.hp.com/research/ptm/downloads/ptm_viewer.htm)
