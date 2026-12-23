---
id: jpeg-xs
name: "JPEG XS"
also_known_as: ["ISO/IEC 21122"]
kinds: ["raster"]
extensions: ["jxs", "jxsc", "jxsi", "jxss"]
mime_types: ["image/jxs", "image/jxsc", "image/jxsi", "image/jxss"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG XS"
  pronom: []
  wikidata: ["Q60776453"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# JPEG XS

JPEG XS is a light compression method for pictures and video, made for sending high-quality live video with almost no delay. It is published by the JPEG committee as ISO/IEC 21122.

## How to recognise it

- Can be wrapped in an ISOBMFF-based file format ([implementation](https://gitlab.com/wg1/jpeg-xl/-/blob/master/tools/box/box.cc), see [format overview](https://gitlab.com/wg1/jpeg-xl/-/blob/main/doc/format_overview.md)), similar to [JPEG XL](../j/jpeg-xl.md):
  - the first 4 bytes would be the size of the box (`00 00 00 0C`, meaning 12 bytes long),
  - the box ID would be `4A 58 53 20` (in ASCII `JXS `) and
  - the box content would be the overall signature `0D 0A 87 0A`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| First edition | 2019 | | [jpeg.org](https://jpeg.org/jpegxs/workplan.html) |
| Second edition | 2022 | Adds a profile for exact, lossless coding | [jpeg.org](https://jpeg.org/jpegxs/workplan.html), [Wikipedia](https://en.wikipedia.org/wiki/JPEG_XS) |
| Third edition | 2024 | Current. An amendment to part 1 followed in 2026 | [jpeg.org](https://jpeg.org/jpegxs/workplan.html) |

Part 1 is the coding, part 2 the profiles, and part 3 the file and transport formats.

## What opens it

| Program | What it does |
|---|---|
| SVT-JPEG-XS | decodes the picture |
| FFmpeg (libsvtjpegxs) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ISO/IEC 21122 - JPEG XS low-latency lightweight image coding system. (These documents are probably not free to download.)
  - [ISO/IEC 21122-1:2019](https://www.iso.org/standard/74535.html) - Part 1: Core coding system
  - [ISO/IEC 21122-2:2019](https://www.iso.org/standard/74536.html) - Part 2: Profiles and buffer models
  - [ISO/IEC 21122-3:2019](https://www.iso.org/standard/74537.html) - Part 3: Transport and container formats
  - [ISO/IEC 21122-4](https://www.iso.org/standard/74538.html) - Part 4: Conformance testing
  - [ISO/IEC 21122-5](https://www.iso.org/standard/74539.html) - Part 5: Reference software
- [Parts and editions](https://jpeg.org/jpegxs/workplan.html)

### More links

- [jpeg.org: Overview of JPEG XS](https://jpeg.org/jpegxs/index.html)
- [JPEG XS](https://en.wikipedia.org/wiki/JPEG_XS)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG XL](../j/jpeg-xl.md): a separate standard with a similar name and the same style of container
- [HEIF](../h/heif.md): can hold JPEG XS, according to the ArchiveTeam wiki

## Technical specification

What the ArchiveTeam wiki says:

### Format details

From the standard's table of contents, we surmise that there is a still image file format called JXS, and an [ISOBMFF](https://fileformats.archiveteam.org/wiki/ISO_Base_Media_File_Format)-based format called Motion JPEG XS. There is also a standard way to use JPEG XS in [HEIF](../h/heif.md).

## Open questions and notes

- The standard is a paid document and was not opened. The `.jxs` still-picture file is known only from its table of contents, through the ArchiveTeam wiki.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG_XS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG_XS), CC0
- <https://github.com/OpenVisualCloud/SVT-JPEG-XS>
- <https://ffmpeg.org/general.html>
- <https://jpeg.org/jpegxs/workplan.html>
- <https://en.wikipedia.org/wiki/JPEG_XS>
- [IANA: image/jxs](https://www.iana.org/assignments/media-types/image/jxs)
- [IANA: image/jxsc](https://www.iana.org/assignments/media-types/image/jxsc)
- [IANA: image/jxsi](https://www.iana.org/assignments/media-types/image/jxsi)
- [IANA: image/jxss](https://www.iana.org/assignments/media-types/image/jxss)
