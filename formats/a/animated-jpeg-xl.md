---
id: animated-jpeg-xl
name: "Animated JPEG XL"
also_known_as: []
kinds: ["animation"]
extensions: ["jxl"]
mime_types: []
platforms: []
developers: ["Joint Photographic Experts Group", "Google", "Cloudinary"]
first_released: "2021"
date_basis: "estimate, with a sourced limit of <=2021"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Animated JPEG XL

[JPEG XL](../j/jpeg-xl.md) files that hold more than one frame, shown one after another. The file type is the same as for still pictures.

## How to recognise it

There is no separate signature. JPEG XL files start with `FF 0A`, or with `00 00 00 0C 4A 58 4C 20 0D 0A 87 0A` when they use the box form. Whether a file is animated is stated in the header that follows.

## Versions and variants

Animation is part of the first version of the standard, ISO/IEC 18181.

## What opens it

| Program | What it does |
|---|---|
| libjxl djxl | decodes the picture |
| FFmpeg jpegxl_anim demuxer | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libjxl](https://github.com/libjxl/libjxl), the reference software

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG XL](../j/jpeg-xl.md): the format itself, described there

## Technical specification

See [JPEG XL](../j/jpeg-xl.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: JPEG XL](https://en.wikipedia.org/wiki/JPEG_XL) (the file format became a standard on 13 October 2021)
- <https://raw.githubusercontent.com/libjxl/libjxl/main/README.md>
- <https://raw.githubusercontent.com/FFmpeg/FFmpeg/master/libavformat/jpegxl_anim_dec.c>
