---
id: jpeg-xt
name: "JPEG XT"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG XT"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "samples"]
---

# JPEG XT

JPEG XT is a backward-compatible extension of the [JPEG](../j/jpeg.md) graphics format. It offers higher bit depths, high dynamic range, lossless and near-lossless compression, and transparency.

JPEG XT is similar in concept to [JPEG-HDR](../j/jpeg-hdr.md). Its precise relationship to JPEG-HDR is not clear; the formats do not appear to be compatible.

All the critical parts of the standard were published as of 2016-10-15. The final part of the original standard was published in 2018-03.

## How to recognise it

A JPEG XT file contains one or more APP11 segments (see [JPEG](../j/jpeg.md)) whose data begins with ASCII "`JP`".

This does not distinguish JPEG XT from [JUMBF](https://fileformats.archiveteam.org/wiki/JUMBF) and potentially other formats. To do that, one might have to look for the "`jpxt`" brand.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a JPEG file; extra data may be ignored |
| ImageMagick | only as a JPEG file; extra data may be ignored |
| image-rs | only as a JPEG file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Software for JPEG XT](http://www.jpeg.org/jpegxt/software.html)
- [Thomas Richter's libjpeg](https://github.com/thorfdbg/libjpeg)

## Documentation

Most of these documents are not free to download.
- [ISO/IEC 18477-1:2015](https://www.iso.org/standard/62552.html) - Part 1: Scalable compression and coding of continuous-tone still images
  - [ISO/IEC 18477-1 preview](https://webstore.iec.ch/preview/info_isoiec18477-1%7Bed1.0%7Den.pdf)
- [ISO/IEC 18477-2:2016](https://www.iso.org/standard/66070.html) - Part 2: Extensions for high dynamic range images
- [ISO/IEC 18477-3:2015](https://www.iso.org/standard/66071.html) - Part 3: Box file format
- [ISO/IEC 18477-4:2017](https://www.iso.org/standard/66072.html) - Part 4: Conformance testing
- [ISO/IEC 18477-5:2018](https://www.iso.org/standard/66073.html) - Part 5: Reference software
- [ISO/IEC 18477-6:2016](https://www.iso.org/standard/67168.html) - Part 6: IDR Integer Coding
- [ISO/IEC 18477-7:2016](https://www.iso.org/standard/67169.html) - Part 7: HDR Floating-Point Coding
- [ISO/IEC 18477-8:2016](https://www.iso.org/standard/68663.html) - Part 8: Lossless and Near-lossless Coding
- [ISO/IEC 18477-9:2016](https://www.iso.org/standard/68664.html) - Part 9: Alpha Channel Coding

### More links

- [Overview of JPEG XT](http://www.jpeg.org/jpegxt/index.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Like [JPEG-HDR](../j/jpeg-hdr.md), it uses APP11 segments. Unlike JPEG-HDR, the data in those segments uses [boxes/atoms format](https://fileformats.archiveteam.org/wiki/boxes/atoms_format), with the brand "`jpxt`".

## Open questions and notes

- only the ordinary low-range picture
- the extension layers are ignored

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG_XT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG_XT), CC0
- ::
