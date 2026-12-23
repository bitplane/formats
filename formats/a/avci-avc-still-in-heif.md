---
id: avci-avc-still-in-heif
name: "AVCI (AVC still in HEIF)"
also_known_as: ["AVCI", "AVCS"]
kinds: ["raster"]
extensions: ["avci", "avcs"]
mime_types: ["image/avci", "image/avcs"]
platforms: []
developers: ["MPEG"]
first_released: "~2015"
date_basis: "estimate, with a sourced limit of >=2015"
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

# AVCI (AVC still in HEIF)

A still picture packed with the H.264 video method (AVC) in the HEIF container. It is a rare relative of the HEIC files that Apple's phones make.

## How to recognise it

Not checked separately; see [HEIF](../h/heif.md). The extensions are `.avci` for one picture and `.avcs` for a sequence.

## Versions and variants

There is one kind for still pictures and one for sequences.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes, with conditions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: HEIF, section on AVCI](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [HEIF](../h/heif.md): the container
- [AVIF](../a/avif.md): the same container with AV1

## Technical specification

The format is defined in an annex of ISO/IEC 23008-12, the HEIF standard, which was finished in the middle of 2015. The coding is that of H.264.

## Open questions and notes

- Apple's systems open `.avci` and `.avcs` files but make only `.heic`, says Wikipedia.

## Sources

- Date: <https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format>
- [Wikipedia: HEIF](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format)
- [ImageMagick: `heic.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/heic.c), which lists AVCI
