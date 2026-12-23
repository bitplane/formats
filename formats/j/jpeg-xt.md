---
id: jpeg-xt
name: "JPEG XT"
also_known_as: ["ISO/IEC 18477"]
kinds: ["raster"]
extensions: ["jpg", "jpeg"]
mime_types: []
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "2015"
date_basis: "sourced; year of parts 1 and 3"
registry_ids:
  just_solve: "JPEG XT"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# JPEG XT

JPEG XT is a backward-compatible extension of [JPEG](../j/jpeg.md). It adds higher bit depths, high dynamic range, lossless and near-lossless compression, and transparency. An ordinary JPEG viewer still shows a normal picture.

## How to recognise it

A JPEG XT file contains one or more APP11 segments (see [JPEG](../j/jpeg.md)) whose data begins with ASCII "`JP`".

This does not distinguish JPEG XT from [JUMBF](https://fileformats.archiveteam.org/wiki/JUMBF) and potentially other formats. To do that, one might have to look for the "`jpxt`" brand.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Part 1: Core coding | 2015; third edition 2024 | | [jpeg.org](https://jpeg.org/jpegxt/workplan.html) |
| Part 2: High dynamic range | 2016 | Based on Dolby's [JPEG-HDR](../j/jpeg-hdr.md) | [jpeg.org](https://jpeg.org/jpegxt/workplan.html), [Wikipedia](https://en.wikipedia.org/wiki/JPEG_XT) |
| Part 3: Box file format | 2015; second edition 2023 | | [jpeg.org](https://jpeg.org/jpegxt/workplan.html) |
| Part 6: Integer coding | 2016 | | [jpeg.org](https://jpeg.org/jpegxt/workplan.html) |
| Part 7: Floating-point coding | 2016; second edition 2017 | | [jpeg.org](https://jpeg.org/jpegxt/workplan.html) |
| Part 8: Lossless coding | 2016; second edition 2020 | | [jpeg.org](https://jpeg.org/jpegxt/workplan.html) |
| Part 9: Transparency | 2016 | | [jpeg.org](https://jpeg.org/jpegxt/workplan.html) |

Parts 4 and 5 are test material and reference software.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a JPEG file; extra data may be ignored |
| ImageMagick | only as a JPEG file; extra data may be ignored |
| image-rs | only as a JPEG file; extra data may be ignored |
| [Thomas Richter's libjpeg](https://github.com/thorfdbg/libjpeg) (C++) | reads and writes ordinary JPEG with the high dynamic range extensions of JPEG XT |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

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

- [JPEG-HDR](../j/jpeg-hdr.md): what part 2 was based on, but not the same file layout
- [JPEG](../j/jpeg.md): the base picture

## Technical specification

The base picture is a normal JPEG. The extra layers and their instructions are kept in boxes, spread over `APP11` segments of up to 64 KB each, with the brand `jpxt`. The box structure is the one used by JPEG 2000 and MP4. Part 2 uses text settings instead of binary ones. (Sources: [Wikipedia](https://en.wikipedia.org/wiki/JPEG_XT), ArchiveTeam wiki.)

## Open questions and notes

- The standard is a paid document and was not opened.
- Pillow, ImageMagick and image-rs show only the base picture.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG_XT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG_XT), CC0
- <https://jpeg.org/jpegxt/workplan.html>
- [libjpeg README](https://raw.githubusercontent.com/thorfdbg/libjpeg/master/README.md)
