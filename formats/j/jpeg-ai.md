---
id: jpeg-ai
name: "JPEG AI"
also_known_as: ["ISO/IEC 6048", "ITU-T T.840", "JAII", "JAIS"]
kinds: ["raster", "animation"]
extensions: ["jaii", "jais", "jai"]
mime_types: ["image/jaii", "image/jais"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "2025"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# JPEG AI

JPEG AI is a still-picture standard in which neural networks trained on sample pictures do the compression. It was made by the JPEG committee with ISO, IEC and ITU-T. One file is meant to serve both people looking at the picture and programs that recognise what is in it.

## How to recognise it

A file uses the [HEIF](../h/heif.md) container. The extensions are `.jaii` for one picture, whose item in the container has the type `jaii`, and `.jais` for a sequence. The registrations ([image/jaii](https://www.iana.org/assignments/media-types/image/jaii), [image/jais](https://www.iana.org/assignments/media-types/image/jais), both of 1 January 2025) give no fixed beginning.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Version 1 | 2025 | ITU-T T.840.1, ISO/IEC 6048-1:2025. Aimed at viewing by people | [jpeg.org](https://jpeg.org/jpegai/) |

The decoder comes in three sizes, called Main@Simple, Main@Base and Main@High, which trade quality for speed.

## What opens it

| Program | What it does |
|---|---|
| [JPEG AI reference software](https://gitlab.com/wg1/jpeg-ai/jpeg-ai-reference-software) (Python) | encodes from PNG and decodes to PNG. Asks for Linux and CUDA |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JPEG AI](https://jpeg.org/jpegai/) and its [document list](https://jpeg.org/jpegai/documentation.html), which includes a 2021 white paper

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [HEIF](../h/heif.md): the container
- [JPEG XL](../j/jpeg-xl.md) and [JPEG](../j/jpeg.md): other picture standards from the same committee

## Technical specification

From [jpeg.org](https://jpeg.org/jpegai/): brightness and colour are coded separately, parts of a picture can be decoded on their own, and the stream can be used for recognition tasks without decoding the pixels. The byte layout is in the standard, which was not opened.

The file form is part 5 of the standard, ISO/IEC 6048-5.

## Open questions and notes

- No source was found for the `.jai` extension.
- Wikipedia has no article on JPEG AI, so the link the draft gave was removed.

## Sources

- Date: <https://jpeg.org/jpegai/>, also the description
- [Reference software README](https://gitlab.com/wg1/jpeg-ai/jpeg-ai-reference-software/-/raw/main/README.md)
- <https://www.iana.org/assignments/media-types/image/jaii>
- <https://www.iana.org/assignments/media-types/image/jais>
