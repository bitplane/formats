---
id: yuv
name: "YUV"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "~1980"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "YUV"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# YUV

YUV is a color space in which the Y component indicates the brightness, and the U and V components make up the "chroma", which indicates the hue. Removing the U and V components leaves a gray-scale image, so it was handy for use in television formats to keep color TV pictures compatible with black-and-white TVs.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| netpbm vidtoppm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/YUV)
- [An explanation of YUV color space](http://softpixel.com/~cwright/programming/colorspace/yuv/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the size must be given by the user

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/YUV), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 495
- [im: `coders/yuv.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/yuv.c)
