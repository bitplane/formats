---
id: heif-image-sequence
name: "HEIF image sequence"
also_known_as: []
kinds: ["animation"]
extensions: ["heics"]
mime_types: ["image/heic-sequence", "image/heif-sequence"]
platforms: []
developers: ["MPEG"]
first_released: "2015"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# HEIF image sequence

A HEIF file that holds a series of pictures, such as an animation or a burst of photos. The pictures are packed together like a film.

## How to recognise it

Extensions `.heics` and `.heifs`; MIME types `image/heic-sequence` and `image/heif-sequence` (Wikipedia). See [HEIF](../h/heif.md) for the signature.

## Versions and variants

See [HEIF](../h/heif.md).

## What opens it

| Program | What it does |
|---|---|
| libheif | reads and writes, also with transparency |
| ImageMagick | only as a HEIF file; may ignore the rest |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libheif: sequences](https://github.com/strukturag/libheif/wiki/Reading-and-Writing-Sequences)
- [Wikipedia](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format)

## Samples

None recorded yet.

## Original software

- [libheif](https://github.com/strukturag/libheif), open source; writes the format

## Related formats

- [HEIF](../h/heif.md): the format for single pictures
- [AVIF image sequence](../a/avif-image-sequence.md): the same with AV1

## Technical specification

The same boxes as in [HEIF](../h/heif.md), with a film track in place of single pictures. A picture can use parts of the one before it, which makes the file smaller (Wikipedia).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format>
- [Wikipedia: High Efficiency Image File Format](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format)
- [libheif](https://github.com/strukturag/libheif)
