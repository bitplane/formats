---
id: uyvy-pal-raw-yuv-4-2-2
name: "UYVY / PAL raw YUV 4:2:2"
also_known_as: ["YCbCr 4:2:2", "Y422", "UYNV"]
kinds: ["raster"]
extensions: ["uyvy", "pal"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# UYVY / PAL raw YUV 4:2:2

Bare pixels from video, with nothing else in the file. Each pixel has its own brightness, and two neighbours share their colour.

## How to recognise it

There is no signature. ImageMagick uses `.uyvy` and `.pal`. XnView uses `.uyvy`, `.yuv` and `.qtl`.

## Versions and variants

| Name | Order of the bytes | Source |
|---|---|---|
| UYVY | blue difference, first pixel, red difference, second pixel | [Microsoft](https://learn.microsoft.com/en-us/windows/win32/medfound/recommended-8-bit-yuv-formats-for-video-rendering) |
| YUY2 | the same with each pair of bytes swapped | [Microsoft](https://learn.microsoft.com/en-us/windows/win32/medfound/recommended-8-bit-yuv-formats-for-video-rendering) |
| HDYC | as UYVY, with the colours of HD television | [fourcc.org](https://fourcc.org/pixel-format/yuv-uyvy/) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes; the user must give the size |
| XnView | in its format list, as "YUV 16Bits" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [8-bit YUV formats](https://learn.microsoft.com/en-us/windows/win32/medfound/recommended-8-bit-yuv-formats-for-video-rendering), Microsoft
- [UYVY](https://fourcc.org/pixel-format/yuv-uyvy/), fourcc.org
- [YCbCr 4:2:2](https://wiki.multimedia.cx/index.php/UYVY), MultimediaWiki

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [YUV](../y/yuv.md): other orders of the same kind of pixels
- [QTL](../q/qtl.md): an extension that XnView uses for this format

## Technical specification

Four bytes hold two pixels: U, Y of the first pixel, V, Y of the second. There is no header, and the rows follow each other. ImageMagick makes an odd width even.

## Open questions and notes

- PAL is also the name of a television system. ImageMagick uses the word only as a second name for these files.

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 494
- [im: `coders/uyvy.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/uyvy.c)
- <https://learn.microsoft.com/en-us/windows/win32/medfound/recommended-8-bit-yuv-formats-for-video-rendering>
- <https://fourcc.org/pixel-format/yuv-uyvy/>
- <https://wiki.multimedia.cx/index.php/UYVY>
