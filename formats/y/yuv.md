---
id: yuv
name: "YUV"
also_known_as: []
kinds: ["raster"]
extensions: ["yuv", "qtl", "uyvy"]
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
status: researched
needs: ["date", "samples"]
---

# YUV

Pixels stored as brightness and two colour values, instead of red, green and blue. Files have only the pixels, without a header, and mostly come from video work.

## How to recognise it

No signature. A program must be told the size and the kind.

## Versions and variants

| Kind | Colour values |
|---|---|
| 4:4:4 | one pair for each pixel |
| 4:2:2 | one pair for two pixels side by side |
| 4:2:0 | one pair for each block of 2x2 pixels |
| 4:1:1 | one pair for four pixels side by side |

The values can be mixed pixel by pixel, or stored as three pictures one after another.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes; the size must be given |
| netpbm vidtoppm | decodes the picture |
| XnView | lists the kinds 4:1:1, 4:2:2 and 4:4:4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ImageMagick: `yuv.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/yuv.c)

## Samples

None recorded yet.

## Original software

None; many programs and devices write such files.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md): the same idea with other colours

## Technical specification

The first value of each pixel is the brightness. The eye sees fine detail in brightness better than in colour, so most kinds keep fewer colour values.

## Open questions and notes

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/YUV), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 495
- [im: `coders/yuv.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/yuv.c)
- <https://en.wikipedia.org/wiki/YUV>
