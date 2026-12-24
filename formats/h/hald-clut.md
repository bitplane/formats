---
id: hald-clut
name: "Hald CLUT"
also_known_as: ["Hald colour lookup table", "HaldCLUT"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Eskil Steenberg"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Hald CLUT

A picture that is really a table: it says for every colour which colour should take its place. People use it to give photos a certain look, for example that of an old film. It is not a file type of its own. Any format without loss can hold it, most often PNG or TIFF.

## How to recognise it

The file looks like an ordinary PNG or TIFF. The picture is square, and its side is a cube number: 8, 27, 64, 125, 216, 343, 512 and so on. It shows a regular pattern of many small colour runs.

## Versions and variants

The level is the cube root of the side. The table has level × level steps for each of red, green and blue.

| Level | Side in pixels | Steps for each colour | Source |
|---|---|---|---|
| 2 | 8 | 4 | the smallest one allowed, [Steenberg](http://www.quelsolaar.com/technology/clut.html) |
| 4 | 64 | 16 | recommended for 8 bits per colour, same |
| 8 | 512 | 64 | recommended for 8 bits per colour, same |
| 16 | 4096 | 256 | recommended for 10, 12 or 16 bits; every program should be able to read up to this level, same |

## What opens it

| Program | What it does |
|---|---|
| [ImageMagick](https://github.com/ImageMagick/ImageMagick/blob/6d39f39749511086df74c76f3190b106399f8ea1/coders/hald.c) | `hald:8` makes a table that changes nothing; `-hald-clut` uses a table |
| [GraphicsMagick](https://graphicsmagick.sourceforge.io/api/hclut.html) | `identity:8` makes a table that changes nothing; uses a table |
| [FFmpeg](https://ffmpeg.org/ffmpeg-filters.html) | `haldclutsrc` makes a table, the filter `haldclut` uses one on a film |
| [RawTherapee](https://github.com/Beep6581/RawTherapee/blob/ed85e6628fdc7a7ef305cb8c32c7075f70111abf/rtengine/clutstore.cc) | uses a table on photos |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Color correction with Hald CLUTs](http://www.quelsolaar.com/technology/clut.html): Eskil Steenberg's own description, with sample code
- [GraphicsMagick: `HaldClutImage`](https://graphicsmagick.sourceforge.io/api/hclut.html): sizes and limits
- [FFmpeg filters: `haldclut`](https://ffmpeg.org/ffmpeg-filters.html): what happens with pictures that are not square
- [ImageMagick: `hald.c`](https://github.com/ImageMagick/ImageMagick/blob/6d39f39749511086df74c76f3190b106399f8ea1/coders/hald.c): makes the table that changes nothing
- [RawTherapee: `clutstore.cc`](https://github.com/Beep6581/RawTherapee/blob/ed85e6628fdc7a7ef305cb8c32c7075f70111abf/rtengine/clutstore.cc): a reader that calculates between the steps

## Samples

None recorded yet.

## Original software

- [Eskil Steenberg's page](http://www.quelsolaar.com/technology/clut.html) offers his sample programs with their source

## Related formats

- [PNG](../p/png.md) and [TIFF](../t/tiff.md): the usual files for it

## Technical specification

Take the pixels one after another, row by row from the top left. For level *L* there are *n* = *L* × *L* steps for each colour.

- Red changes fastest: the first *n* pixels go from no red to full red.
- Green goes up by one step after every *n* pixels.
- Blue goes up by one step after every *n* × *n* pixels, which is *L* whole rows.

So the entry for the steps *r*, *g*, *b* (each from 0 to *n* − 1) is pixel number *r* + *g* × *n* + *b* × *n* × *n*. In a table that changes nothing, the colour of this pixel is *r* / (*n* − 1), *g* / (*n* − 1), *b* / (*n* − 1) of full brightness.

To use a table, find the entry for the colour of a pixel and take the colour stored there. For colours between two steps, programs calculate a value from the entries around it.

## Open questions and notes

- A format with loss, such as JPEG, damages the table.
- FFmpeg takes the largest fitting square at the top left if the picture is not square, so there may be a preview beside or below it.
- RawTherapee looks at the end of the file name: if it is the name of one of its colour spaces, the table is used in that space. Without it, it takes sRGB.

## Sources

- Date: no source
- [Color correction with Hald CLUTs](http://www.quelsolaar.com/technology/clut.html)
- [GraphicsMagick: `HaldClutImage`](https://graphicsmagick.sourceforge.io/api/hclut.html)
- [FFmpeg filters: `haldclut`](https://ffmpeg.org/ffmpeg-filters.html)
- [ImageMagick: `hald.c`](https://github.com/ImageMagick/ImageMagick/blob/6d39f39749511086df74c76f3190b106399f8ea1/coders/hald.c)
- [RawTherapee: `clutstore.cc`](https://github.com/Beep6581/RawTherapee/blob/ed85e6628fdc7a7ef305cb8c32c7075f70111abf/rtengine/clutstore.cc)
