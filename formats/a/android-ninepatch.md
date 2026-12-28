---
id: android-ninepatch
name: "Android NinePatch"
also_known_as: ["9-patch", "Nine-patch PNG"]
kinds: ["raster"]
extensions: ["9.png", "png"]
mime_types: []
platforms: ["Android"]
developers: ["Google"]
first_released: ""
date_basis: "no source"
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

# Android NinePatch

A PNG picture for buttons and speech bubbles in Android apps. Only marked parts of it are stretched, so the corners stay sharp at any size. The marks are black lines in a border of one pixel around the picture. When the app is built, the border is removed and the marks go into a chunk of the PNG file.

## How to recognise it

A source file has a name that ends in `.9.png`. A built file is a PNG with a chunk `npTc`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Any PNG program | shows the picture |
| [Draw 9-patch](https://developer.android.com/studio/write/draw9patch) | editor in Android Studio |
| [NinePatchChunk](https://github.com/Anatolii/NinePatchChunk) | Java library that reads and makes the chunk |

## Documentation

- [Drawables: nine-patch](https://developer.android.com/develop/ui/views/graphics/drawables), Android's guide: the meaning of the border
- [`ResourceTypes.h`](https://github.com/aosp-mirror/platform_frameworks_base/blob/1cdfff555f4a21f71ccc978290e2e212e2f8b168/libs/androidfw/include/androidfw/ResourceTypes.h), Android's source: the fields of the chunk

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): the format that it is built on
- [Android VectorDrawable](../a/android-vectordrawable.md): pictures made of lines for the same apps

## Technical specification

**Source file.** The border has one pixel on each side. Black pixels at the left and at the top mark the parts that stretch. Black pixels at the right and at the bottom mark the area for the text, and may be left out.

**Built file.** From Android's source, the chunk `npTc` holds:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | used only in memory |
| 1 | 1 | number of marks across |
| 2 | 1 | number of marks down |
| 3 | 1 | number of colours |
| 4 | 8 | places of the marks, used only in memory |
| 12 | 16 | space around the text: left, right, top, bottom |
| 28 | 4 | place of the colours, used only in memory |
| 32 | 4 each | marks across, marks down, colours |

Two marks are the start and the end of one part that stretches. There is one colour for each part of the picture. 0 means that the part is fully transparent, and 1 that it has more than one colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Drawables: nine-patch](https://developer.android.com/develop/ui/views/graphics/drawables)
- [`ResourceTypes.h`](https://github.com/aosp-mirror/platform_frameworks_base/blob/1cdfff555f4a21f71ccc978290e2e212e2f8b168/libs/androidfw/include/androidfw/ResourceTypes.h)
