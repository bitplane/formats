---
id: lossless-jpeg
name: "Lossless JPEG (original)"
also_known_as: []
kinds: ["raster"]
extensions: ["jpg", "ljpg", "ljpeg"]
mime_types: []
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Lossless JPEG (original)"
  pronom: []
  wikidata: []
  loc: ["fdd000334"]
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Lossless JPEG (original)

The original lossless JPEG (sometimes called lossless JPEG-1) refers to the original [JPEG](../j/jpeg.md) format when used with lossless compression, instead of the usual lossy compression. It is a standard type of JPEG file, defined in the original JPEG standard (ITU-T Rec. T.81). Though few applications support it, it has found some use in the medical industry (see [DICOM](../d/dicom.md)), and in some [raw camera formats](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors). Note that this format is distinct from [JPEG-LS](../j/jpeg-ls.md).

A lossless JPEG image may have any bit depth from 2 to 16 bits per sample. The compression scheme uses [Huffman coding](https://fileformats.archiveteam.org/wiki/Huffman_coding) or [arithmetic coding](https://fileformats.archiveteam.org/wiki/arithmetic_coding).

## How to recognise it

A lossless JPEG file is identified by the presence of an SOF3, SOF7, SOF11, or SOF15 segment. Refer to [JPEG](../j/jpeg.md) for a discussion of JPEG segments.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| T.81 (ISO/IEC 10918-1) | September 1992 | Part of the first JPEG standard, in Annex H | [ITU-T](https://www.itu.int/rec/T-REC-T.81/en), [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000334.shtml) |

It comes in several kinds: Huffman or arithmetic coding, and on its own or as part of a hierarchical file.

## What opens it

| Program | What it does |
|---|---|
| [Thomas Richter's libjpeg](https://github.com/thorfdbg/libjpeg) | reads and writes; describes itself as a complete implementation of the standard |
| ffmpeg | decodes the picture, as part of its JPEG decoder |
| [LibRaw](https://www.libraw.org/) and dcraw | decode it inside camera raw files |

Old patches and tools named by the ArchiveTeam wiki, not checked: `ljpeg-6b` for the IJG library, Cornell's `pnmtoljpg`, and Stanford's PVRG JPEG.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T Rec. T.81](http://www.w3.org/Graphics/JPEG/itu-t81.pdf): The JPEG standard
- [Library of Congress: fdd000334](https://www.loc.gov/preservation/digital/formats/fdd/fdd000334.shtml)

## Samples

- [ljpeg-6b.tar.gz](ftp://ftp.graphicsmagick.org/pub/GraphicsMagick/delegates/ljpeg-6b.tar.gz) → testimgl.jpg
- [ljpg.tar.Z](ftp://ftp.cs.cornell.edu/pub/multimed/ljpg.tar.Z) → F-18.ljpg

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the same file structure with lossy compression
- [JPEG-LS](../j/jpeg-ls.md): the committee's later lossless format, which works differently
- Camera raw files often use it for their pixels, for example [Leaf MOS](../l/leaf-mos.md)

## Technical specification

The file is an ordinary [JPEG](../j/jpeg.md) stream, but without the 8 × 8 blocks and the DCT. Each pixel is guessed from its neighbours, and the difference is packed with a Huffman or arithmetic code. The kind is given by the frame marker: SOF3 or SOF7 for Huffman, SOF11 or SOF15 for arithmetic.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lossless_JPEG_(original)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lossless_JPEG_(original)), CC0
- [ffmpeg: `libavcodec/mjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegdec.c)
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000334.shtml>
