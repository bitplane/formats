---
id: lossless-jpeg
name: "Lossless JPEG (original)"
also_known_as: []
kinds: ["raster"]
extensions: ["jpg", "ljpg", "ljpeg"]
mime_types: []
platforms: []
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Lossless JPEG (original)"
  pronom: []
  wikidata: []
  loc: ["fdd000334"]
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Lossless JPEG (original)

The original lossless JPEG (sometimes called lossless JPEG-1) refers to the original [JPEG](../j/jpeg.md) format when used with lossless compression, instead of the usual lossy compression. It is a standard type of JPEG file, defined in the original JPEG standard (ITU-T Rec. T.81). Though few applications support it, it has found some use in the medical industry (see [DICOM](../d/dicom.md)), and in some [raw camera formats](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors). Note that this format is distinct from [JPEG-LS](../j/jpeg-ls.md).

A lossless JPEG image may have any bit depth from 2 to 16 bits per sample. The compression scheme uses [Huffman coding](https://fileformats.archiveteam.org/wiki/Huffman_coding) or [arithmetic coding](https://fileformats.archiveteam.org/wiki/arithmetic_coding).

## How to recognise it

A lossless JPEG file is identified by the presence of an SOF3, SOF7, SOF11, or SOF15 segment. Refer to [JPEG](../j/jpeg.md) for a discussion of JPEG segments.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture: the lossless path is part of its JPEG decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Thomas Richter's libjpeg](https://github.com/thorfdbg/libjpeg)
- [ljpeg-6b.tar.gz](ftp://ftp.graphicsmagick.org/pub/GraphicsMagick/delegates/ljpeg-6b.tar.gz): Lossless JPEG patch for [IJG libjpeg 6b](http://www.ijg.org/files/jpegsrc.v6b.tar.gz) (presumably by Ken Murchison)
- [Lossless JPEG Codec (Cornell University)](ftp://ftp.cs.cornell.edu/pub/multimed/ljpg.tar.Z): pnmtoljpg, ljpgtopnm
- [Stanford PVRG JPEG](http://www.dclunie.com/jpegge.html)
  - [Linux port](http://www.cs.unibo.it/~roffilli/pub/JPEGv1.2.1_LINUXport.tgz) by [Matteo Roffilli](http://www.cs.unibo.it/~roffilli/sw.html)
- [dcraw](http://www.cybercom.net/~dcoffin/dcraw/) includes a (probably incomplete) Lossless JPEG decoder

## Documentation

- [ITU-T Rec. T.81](http://www.w3.org/Graphics/JPEG/itu-t81.pdf): The JPEG standard

## Samples

- [ljpeg-6b.tar.gz](ftp://ftp.graphicsmagick.org/pub/GraphicsMagick/delegates/ljpeg-6b.tar.gz) → testimgl.jpg
- [ljpg.tar.Z](ftp://ftp.cs.cornell.edu/pub/multimed/ljpg.tar.Z) → F-18.ljpg

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lossless_JPEG_(original)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lossless_JPEG_(original)), CC0
- [ffmpeg: `libavcodec/mjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegdec.c)
