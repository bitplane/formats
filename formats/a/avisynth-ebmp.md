---
id: avisynth-ebmp
name: "AviSynth EBMP"
also_known_as: ["Extended BMP"]
kinds: ["raster", "video"]
extensions: ["ebmp"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["AviSynth developers"]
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
needs: ["date", "samples", "second reader"]
---

# AviSynth EBMP

AviSynth is a scripted video editor. Its filter ImageWriter saves frames as numbered pictures, and EBMP is the type that it writes itself, without a library. An EBMP file is a [BMP](../b/bmp.md) that can also hold YUV pixels in separate planes.

## How to recognise it

The files begin with `BM`, as every BMP does. A file with YUV planes has the number 3 at offset 26, where a normal BMP has 1.

## Versions and variants

- One plane: RGB, YUY2 or grey. The manual calls the RGB and grey files standard BMP files.
- Three planes: YUV with 8 bits for each value. The number of bits tells how the colour planes are reduced, except that 16 and 12 bits each have two meanings.

## What opens it

| Program | What it does |
|---|---|
| [AviSynth+](https://github.com/AviSynth/AviSynthPlus) | ImageSource (ImageReader) reads the files, ImageWriter writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ImageWriter](https://github.com/AviSynth/AviSynthPlus/blob/a8c8422173bedf1114d2da58dc08413648e7a794/distrib/docs/english/source/avisynthdoc/corefilters/imagewriter.rst), AviSynth+ manual.
- [ImageWriter.cpp](https://github.com/AviSynth/AviSynthPlus/blob/a8c8422173bedf1114d2da58dc08413648e7a794/plugins/ImageSeq/ImageWriter.cpp) and [ImageReader.cpp](https://github.com/AviSynth/AviSynthPlus/blob/a8c8422173bedf1114d2da58dc08413648e7a794/plugins/ImageSeq/ImageReader.cpp): the writer and the reader.

## Samples

None recorded yet.

## Original software

AviSynth. ImageWriter came with version 2.5.1, the choice of the file type with version 2.5.2.

## Related formats

- [BMP](../b/bmp.md): the format that this one extends.
- [YUV](../y/yuv.md): the same planes without a header.

## Technical specification

Numbers are little endian. The file has the usual two headers of a BMP, 14 and 40 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `BM` |
| 2 | 4 | size of the file |
| 6 | 4 | 0 |
| 10 | 4 | start of the pixels, 54 |
| 14 | 4 | size of the second header, 40 |
| 18 | 4 | width |
| 22 | 4 | height |
| 26 | 2 | planes: 1 or 3 |
| 28 | 2 | bits per pixel, over all planes |
| 30 | 4 | compression, always 0 |
| 34 | 4 | size of the pixels in bytes |
| 38 | 16 | 0 |

| Planes | Bits | Pixels |
|---|---|---|
| 1 | 32 | blue, green, red, alpha |
| 1 | 24 | blue, green, red |
| 1 | 16 | YUY2 |
| 1 | 8 | grey |
| 3 | 24 | YV24: colour planes in full size |
| 3 | 16 | YV16: colour planes with half the width; or YUV440: with half the height |
| 3 | 12 | YV12: half the width and half the height; or YV411: a quarter of the width |
| 3 | 9 | YUV410: a quarter of the width and of the height |

The reader takes 16 bits as YV16 and 12 bits as YV12, unless the script names the other kind.

With three planes, the whole Y plane comes first, then U, then V, one byte per value. Each row of each plane is filled up with zeros to a multiple of 4 bytes. The planes begin with the top row. Grey pictures and RGB pictures begin with the bottom row, as in a normal BMP.

## Open questions and notes

- A grey file has no colour table, though the number of colours is 0, which means a full table in a normal BMP. Other programs may therefore read it wrongly.
- A normal BMP with 16 bits per pixel holds RGB. Here it is YUY2, and nothing in the header tells the two apart.
- The order of the rows with YUY2 is not stated in the sources.

## Sources

- Date: no source
- [ImageWriter](https://github.com/AviSynth/AviSynthPlus/blob/a8c8422173bedf1114d2da58dc08413648e7a794/distrib/docs/english/source/avisynthdoc/corefilters/imagewriter.rst)
- [ImageWriter.cpp](https://github.com/AviSynth/AviSynthPlus/blob/a8c8422173bedf1114d2da58dc08413648e7a794/plugins/ImageSeq/ImageWriter.cpp)
- [ImageReader.cpp](https://github.com/AviSynth/AviSynthPlus/blob/a8c8422173bedf1114d2da58dc08413648e7a794/plugins/ImageSeq/ImageReader.cpp)
- [Wikipedia: AviSynth](https://en.wikipedia.org/wiki/AviSynth): the platforms
