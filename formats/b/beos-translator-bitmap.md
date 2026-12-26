---
id: beos-translator-bitmap
name: "BeOS translator bitmap"
also_known_as: ["Be Bitmap Format", "B_TRANSLATOR_BITMAP"]
kinds: ["raster"]
extensions: []
mime_types: ["image/x-be-bitmap"]
platforms: ["BeOS", "Haiku"]
developers: ["Be Inc.", "Haiku"]
first_released: "<=1998"
date_basis: "sourced limit: the date of the oldest description; 1998-07-01"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# BeOS translator bitmap

The common picture form of the translators of BeOS and Haiku. Each picture translator can turn its own format into this one and back, so a program needs to know only this one. It is a short header with the bits of a system bitmap behind it.

## How to recognise it

The first four bytes are `bits`. The whole header has 32 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Haiku](https://github.com/haiku/haiku/blob/e3bcdcaf98bc333493d74632971e0449c8e552dd/src/add-ons/translators/shared/BaseTranslator.cpp) | the shared part of its translators checks the header and copies the pixels. The repository has a file for coding assistants (`AGENTS.md`); none of the last 300 commits is marked as written with one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Be Newsletter, volume 3, issue 26, 1 July 1998](https://github.com/haiku/website/blob/652c0203af04201b545f35c7a3be736472af4cfb/static/legacy-docs/benewsletter/Issue3-26.html): an engineer of Be explains the header and its byte order.
- [TranslatorFormats.h](https://github.com/haiku/haiku/blob/e3bcdcaf98bc333493d74632971e0449c8e552dd/headers/os/translation/TranslatorFormats.h): the header as Haiku declares it.
- [GraphicsDefs.h](https://github.com/haiku/haiku/blob/e3bcdcaf98bc333493d74632971e0449c8e552dd/headers/os/interface/GraphicsDefs.h): the numbers of the colour spaces.

## Samples

None recorded yet.

## Original software

- Haiku, free and with source: [haiku-os.org](https://www.haiku-os.org/).

## Related formats

- [Haiku Vector Icon Format](../h/haiku-vector-icon-format.md), the icons of the same system.

## Technical specification

**Header, 32 bytes, high byte first:**

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 4 | `bits` |
| 4 | 16 | Bounds: left, top, right, bottom as 32-bit floating point numbers |
| 20 | 4 | Bytes per row |
| 24 | 4 | Colour space |
| 28 | 4 | Size of the pixel data |

The bounds name the first and the last pixel, so the width is right − left + 1 and the height bottom − top + 1. The data size is bytes per row × height. The example code in the newsletter multiplies by the width instead, which is a slip: Haiku checks against the height.

**Pixels.** Rows from the top, each as long as "bytes per row" says; there may be unused bytes at the end. The byte order of the pixels follows from the colour space, not from that of the header.

| Number | Name | Pixel |
| --- | --- | --- |
| 0x0008 | `B_RGB32` | Blue, green, red, unused |
| 0x2008 | `B_RGBA32` | Blue, green, red, opacity |
| 0x0003 | `B_RGB24` | Blue, green, red |
| 0x0005 | `B_RGB16` | 16-bit word, low byte first: red 5, green 6, blue 5 bits, red highest |
| 0x0010 | `B_RGB15` | 16-bit word, low byte first: 1 unused, red 5, green 5, blue 5 bits |
| 0x2010 | `B_RGBA15` | The same with 1 bit of opacity on top |
| 0x0004 | `B_CMAP8` | One byte, a number in the system's palette of 256 colours |
| 0x0002 | `B_GRAY8` | One byte of grey |
| 0x0001 | `B_GRAY1` | One bit per pixel |
| 0xC001 | `B_CMY24` | Cyan, magenta, yellow |
| 0xC002 | `B_CMY32` | Cyan, magenta, yellow, unused |
| 0xE002 | `B_CMYA32` | Cyan, magenta, yellow, opacity |
| 0xC003 | `B_CMYK32` | Cyan, magenta, yellow, black |

The RGB kinds with 15 bits and more also exist with the bytes the other way round; 0x1000 is added to their number (0x1008, 0x3008, 0x1003, 0x1005, 0x1010, 0x3010).

## Open questions and notes

- No palette is stored. A `B_CMAP8` picture can be shown only with the palette of the system.
- It is mostly passed between programs in memory. No ending for files was found.

## Sources

- [Be Newsletter, volume 3, issue 26, 1 July 1998](https://github.com/haiku/website/blob/652c0203af04201b545f35c7a3be736472af4cfb/static/legacy-docs/benewsletter/Issue3-26.html)
- [TranslatorFormats.h](https://github.com/haiku/haiku/blob/e3bcdcaf98bc333493d74632971e0449c8e552dd/headers/os/translation/TranslatorFormats.h)
- [GraphicsDefs.h](https://github.com/haiku/haiku/blob/e3bcdcaf98bc333493d74632971e0449c8e552dd/headers/os/interface/GraphicsDefs.h)
