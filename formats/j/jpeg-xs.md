---
id: jpeg-xs
name: "JPEG XS"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG XS"
  pronom: []
  wikidata: ["Q60776453"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "samples"]
---

# JPEG XS

JPEG XS is a compressed image and video format, and related standards. It is published as ISO/IEC 21122. As of 2019-08, all the critical parts of the standard had been published.

## How to recognise it

- Can be wrapped in an ISOBMFF-based file format ([implementation](https://gitlab.com/wg1/jpeg-xl/-/blob/master/tools/box/box.cc), see [format overview](https://gitlab.com/wg1/jpeg-xl/-/blob/main/doc/format_overview.md)), similar to [JPEG XL](../j/jpeg-xl.md):
  - the first 4 bytes would be the size of the box (`00 00 00 0C`, meaning 12 bytes long),
  - the box ID would be `4A 58 53 20` (in ASCII `JXS `) and
  - the box content would be the overall signature `0D 0A 87 0A`.

## Versions and variants

None recorded yet.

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

### More links

- [jpeg.org: Overview of JPEG XS](https://jpeg.org/jpegxs/index.html)
- [JPEG XS](https://en.wikipedia.org/wiki/JPEG_XS)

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

From the standard's table of contents, we surmise that there is a still image file format called JXS, and an [ISOBMFF](https://fileformats.archiveteam.org/wiki/ISO_Base_Media_File_Format)-based format called Motion JPEG XS. There is also a standard way to use JPEG XS in [HEIF](../h/heif.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG_XS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG_XS), CC0
- <https://github.com/OpenVisualCloud/SVT-JPEG-XS>
- <https://ffmpeg.org/general.html>
