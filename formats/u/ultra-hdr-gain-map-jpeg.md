---
id: ultra-hdr-gain-map-jpeg
name: "Ultra HDR / gain-map JPEG (ISO 21496-1)"
also_known_as: ["Super HDR", "Adaptive HDR", "JPEG with gain map"]
kinds: ["raster"]
extensions: ["jpg"]
mime_types: []
platforms: []
developers: ["Google"]
first_released: "2023"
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

# Ultra HDR / gain-map JPEG (ISO 21496-1)

A [JPEG](../j/jpeg.md) photo with a second, smaller JPEG picture behind it that says how much brighter each part can be. A screen with a high dynamic range (HDR) uses both. Older programs show only the normal photo. Google brought it out with Android 14.

## How to recognise it

It begins like any JPEG file. The first picture's XMP text has `hdrgm:Version="1.0"`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Ultra HDR 1.0 | 4 October 2023 | First version | [Wikipedia](https://en.wikipedia.org/wiki/Ultra_HDR) |
| Ultra HDR 1.1 | 25 October 2024 | How to add the ISO 21496-1 data as well | [Google](https://developer.android.com/media/platform/hdr-image-format), [Wikipedia](https://en.wikipedia.org/wiki/Ultra_HDR) |
| ISO 21496-1 | not found | The same idea in other data; also for other kinds of picture file | [Google](https://developer.android.com/media/platform/hdr-image-format), [Wikipedia](https://en.wikipedia.org/wiki/High_dynamic_range) |

Samsung calls it Super HDR. Apple calls its use of ISO 21496-1 Adaptive HDR.

## What opens it

| Program | What it does |
|---|---|
| [libultrahdr](https://github.com/google/libultrahdr) (C++) | the owner's own library; reads and writes |
| ImageMagick | reads and writes, if built with libultrahdr |
| Android | reads and writes; ISO 21496-1 from Android 15 |
| Pillow | only the normal photo |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ultra HDR image format 1.1](https://developer.android.com/media/platform/hdr-image-format), Google: the specification
- [Wikipedia: Ultra HDR](https://en.wikipedia.org/wiki/Ultra_HDR)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the base of the file
- [Multi-Picture Format](../m/multi-picture-format.md): the way the second picture is attached

## Technical specification

The normal photo comes first. Its XMP text lists the pictures in the file, one as `Primary` and one as `GainMap`. An MPF block lists them too. The gain map comes after the end of the first JPEG, and can be smaller than the photo.

The gain map's own XMP text has the numbers for the sum: the least and greatest gain, a gamma value, two offsets, and how bright a screen must be. Newer files can also have the ISO 21496-1 data. A reader should then use that.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultra_HDR>
- <https://developer.android.com/media/platform/hdr-image-format>
- <https://github.com/google/libultrahdr>
- <https://en.wikipedia.org/wiki/High_dynamic_range>
- [Pillow: `JpegImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/JpegImagePlugin.py)
- [ImageMagick: `coders/uhdr.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/uhdr.c)
