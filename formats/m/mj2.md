---
id: mj2
name: "MJ2"
also_known_as: []
kinds: ["animation"]
extensions: ["mj2", "mjp2"]
mime_types: ["video/mj2"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "MJ2"
  pronom: ["fmt/337"]
  wikidata: []
  loc: ["fdd000127"]
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# MJ2

MJ2 (also known as Motion JPEG 2000 or Motion JPEG2000) is a video format defined by Part 3 of the [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) standard. MJ2 supports audio as well.

## How to recognise it

The registered MIME type is video/mj2. At least one document (source: [Part 3 Final Proposed Draft Amendment 2](http://www.jpeg.org/public/15444-3fpdam2.doc)) says it is video/mjp2 instead.

The preferred filename extension is .mj2. The MIME type registration lists .mjp2 as an alternate extension.

MJ2 files start with bytes `00 00 00 0c 6a 50 20 20 0d 0a 87 0a ?? ?? ?? ?? 66 74 79 70 6d 6a 70 32`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| MJ2 (Motion JPEG 2000) | not given | [fmt/337](https://pronom.nationalarchives.gov.uk/fmt/337) |

## What opens it

| Program | What it does |
|---|---|
| FFmpeg / OpenJPEG | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- ISO/IEC 15444-3
- [ITU-T Rec. T.802](http://www.itu.int/rec/T-REC-T.802/en) (not free to download)
- [JPEG 2000 Committee Drafts](http://old.jpeg.org/jpeg2000/CDs15444.html) → [fcd15444-3.pdf](http://old.jpeg.org/public/fcd15444-3.pdf)

### More links

- [JPEG 2000](https://en.wikipedia.org/wiki/JPEG_2000)
- [JPEG 2000 standard](http://www.jpeg.org/jpeg2000/)
- [JPEG 2000 Part 3 web site](http://www.jpeg.org/jpeg2000/j2kpart3.html)

## Samples

- [OpenJPEG samples](http://www.openjpeg.org/index.php?menu=samples) → [Speedway.mj2](http://www.openjpeg.org/samples/Speedway.mj2)
- [dexvert samples: motionJPEG2000](https://sembiance.com/fileFormatSamples/video/motionJPEG2000/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Like the other JPEG 2000 file formats, MJ2 files are structured as a sequence of objects called [boxes](https://fileformats.archiveteam.org/wiki/Boxes/atoms_format). Unlike the other JPEG 2000 formats, MJ2 is based on [ISO Base Media File Format](https://fileformats.archiveteam.org/wiki/ISO_Base_Media_File_Format). Codestreams in Motion JPEG 2000 files are JP2 codestreams, as defined for [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q3273017>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MJ2), CC0
- <https://ffmpeg.org/general.html>
