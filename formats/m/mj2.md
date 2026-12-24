---
id: mj2
name: "MJ2"
also_known_as: ["Motion JPEG 2000"]
kinds: ["animation"]
extensions: ["mj2", "mjp2"]
mime_types: ["video/mj2"]
platforms: []
developers: ["Joint Photographic Experts Group (JPEG)"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "MJ2"
  pronom: ["fmt/337"]
  wikidata: []
  loc: ["fdd000127"]
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MJ2

Video in which every picture is packed on its own with [JPEG 2000](../j/jpeg-2000-codestream.md). It can have sound. It is Part 3 of the JPEG 2000 standard.

## How to recognise it

Begins with `00 00 00 0C 6A 50 20 20 0D 0A 87 0A`, then four bytes, then `66 74 79 70 6D 6A 70 32` (`ftypmjp2`). The extension is `.mj2`, sometimes `.mjp2`. The media type is `video/mj2`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| T.802 (01/2005) | January 2005 | First edition from the ITU | [ITU](https://www.itu.int/rec/T-REC-T.802/en) |
| ISO/IEC 15444-3:2007 | 2007 | Second ISO edition, by its number | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000127.shtml) |
| T.802 Amendment 1 | April 2010 | More profiles for archives | [ITU](https://www.itu.int/rec/T-REC-T.802/en), [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000127.shtml) |

The first ISO edition came out in 2001 or 2002. PRONOM lists one kind, [fmt/337](https://pronom.nationalarchives.gov.uk/fmt/337).

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | plays the video; the pictures are decoded with its own JPEG 2000 decoder or with OpenJPEG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T T.802](https://www.itu.int/rec/T-REC-T.802/en), the same text as ISO/IEC 15444-3
- [RFC 3745](https://www.rfc-editor.org/rfc/rfc3745.txt): media types and extensions
- [Library of Congress: Motion JPEG 2000](https://www.loc.gov/preservation/digital/formats/fdd/fdd000127.shtml)

## Samples

- [OpenJPEG samples](http://www.openjpeg.org/index.php?menu=samples) ([archived copy](https://web.archive.org/web/20070426031455/http://www.openjpeg.org:80/index.php?menu=samples)) → [Speedway.mj2](http://www.openjpeg.org/samples/Speedway.mj2)
- [dexvert samples: motionJPEG2000](https://sembiance.com/fileFormatSamples/video/motionJPEG2000/)

## Original software

None recorded yet.

## Related formats

- [JPEG 2000 codestream](../j/jpeg-2000-codestream.md): how each picture is packed
- [JP2](../j/jp2.md): the format for single pictures
- [Motion JPEG](../m/mjpeg-video.md): the same idea with JPEG

## Technical specification

The file is a row of boxes, like other JPEG 2000 files. Unlike them, it follows the ISO base media file format, as MP4 does: the box `moov` describes the tracks and their times, and the pictures are in `mdat`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q3273017>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MJ2), CC0
- <https://ffmpeg.org/general.html>
- <https://www.itu.int/rec/T-REC-T.802/en>
- <https://www.rfc-editor.org/rfc/rfc3745.txt>
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000127.shtml>
- [ffmpeg: `libavformat/mov.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mov.c)
