---
id: yuv
name: "YUV"
also_known_as: ["YCbCr 4:2:2", "Y422", "UYNV", "NV12", "QTL", "Raw YUV", "UYVY / PAL raw YUV 4:2:2"]
kinds: ["raster"]
extensions: ["yuv", "qtl", "uyvy", "pal"]
mime_types: []
platforms: []
developers: []
first_released: "<=1987"
date_basis: "sourced limit: a manual of Abekas for raw 4:2:2 frames, August 1987; our estimate without a source: about 1980"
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

### UYVY and its relatives

In these kinds of 4:2:2, four bytes hold two pixels. ImageMagick uses the extensions `.uyvy` and `.pal`; XnView uses `.uyvy`, `.yuv` and `.qtl`. PAL is also the name of a television system; ImageMagick uses the word only as a second name for these files.

| Name | Order of the bytes | Source |
|---|---|---|
| UYVY | blue difference, first pixel, red difference, second pixel | [Microsoft](https://learn.microsoft.com/en-us/windows/win32/medfound/recommended-8-bit-yuv-formats-for-video-rendering) |
| YUY2 | the same with each pair of bytes swapped | [Microsoft](https://learn.microsoft.com/en-us/windows/win32/medfound/recommended-8-bit-yuv-formats-for-video-rendering) |
| HDYC | as UYVY, with the colours of HD television | [fourcc.org](https://fourcc.org/pixel-format/yuv-uyvy/) |

### NV12

A way to lay out the pixels of a 4:2:0 picture in memory, used by video chips and drivers. A picture takes 12 bits per pixel, so a saved file has width × height × 1.5 bytes. There is no fixed extension.

### QTL

Format lists name `.qtl` as raw video pictures, but nothing was found about where it comes from. XnView allows these kinds for it: 16 bits, 16 bits interleaved, 4:1:1, 4:2:2 and 4:4:4. [reaConverter](https://www.reaconverter.com/convert/qtl.html) has a page about converting it.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes; the size must be given |
| netpbm vidtoppm | decodes the picture |
| ImageMagick, for `.uyvy` and `.pal` | reads and writes; the user must give the size |
| FFmpeg | `rawvideo` reads and writes NV12, if the size and the name `nv12` are given |
| [reaConverter](https://www.reaconverter.com/convert/qtl.html) | has a page about converting `.qtl` |
| XnView | lists the kinds 4:1:1, 4:2:2 and 4:4:4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ImageMagick: `yuv.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/yuv.c)
- [8-bit YUV formats](https://learn.microsoft.com/en-us/windows/win32/medfound/recommended-8-bit-yuv-formats-for-video-rendering), Microsoft
- [UYVY](https://fourcc.org/pixel-format/yuv-uyvy/), fourcc.org
- [YCbCr 4:2:2](https://wiki.multimedia.cx/index.php/UYVY), MultimediaWiki
- [NV12](https://fourcc.org/pixel-format/yuv-nv12/), fourcc.org
- [Planar YUV formats](https://docs.kernel.org/userspace-api/media/v4l/pixfmt-yuv-planar.html), Linux kernel
- [Abekas A60 and A64, preliminary interface manual](https://archive.decromancer.ca/bitsavers.org/pdf/abekas/Abekas_A60_A64_Digital_Disk_Recorder_Preliminary_Interface_Manual_Aug87.pdf), August 1987: raw 4:2:2 frames of digital disk recorders

## Samples

None recorded yet.

## Original software

None; many programs and devices write such files.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md): the same idea with other colours

## Technical specification

The first value of each pixel is the brightness. The eye sees fine detail in brightness better than in colour, so most kinds keep fewer colour values.

### UYVY and its relatives

U, Y of the first pixel, V, Y of the second. There is no header, and the rows follow each other. ImageMagick makes an odd width even.

### NV12

First comes the brightness (Y) of all pixels, one byte each. Then come the colours, for blocks of 2×2 pixels: one byte for U and one for V, in turn. The colour part has half as many rows.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [Abekas A60 and A64, preliminary interface manual](https://archive.decromancer.ca/bitsavers.org/pdf/abekas/Abekas_A60_A64_Digital_Disk_Recorder_Preliminary_Interface_Manual_Aug87.pdf), August 1987
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/YUV), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 495
- [im: `coders/yuv.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/yuv.c)
- <https://en.wikipedia.org/wiki/YUV>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 494
- [im: `coders/uyvy.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/uyvy.c)
- <https://learn.microsoft.com/en-us/windows/win32/medfound/recommended-8-bit-yuv-formats-for-video-rendering>
- <https://fourcc.org/pixel-format/yuv-uyvy/>
- <https://wiki.multimedia.cx/index.php/UYVY>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NV12), CC0
- <https://raw.githubusercontent.com/FFmpeg/FFmpeg/2e805fa820716a8576a967d7dd919cbc56bd5345/libavutil/pixdesc.c>
- <https://fourcc.org/pixel-format/yuv-nv12/>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QTL), CC0
- <https://www.reaconverter.com/convert/qtl.html>
