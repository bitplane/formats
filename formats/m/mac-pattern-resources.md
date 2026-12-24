---
id: mac-pattern-resources
name: "Macintosh pattern resources"
also_known_as: ["PAT", "PAT#", "ppat", "ppt#"]
kinds: ["raster image"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Apple"]
first_released: "<=1987"
date_basis: "sourced limit: Color QuickDraw came with the Macintosh II in 1987, Wikipedia; the black-and-white pattern is older"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "mime type"]
---

# Macintosh pattern resources

Small pictures that the classic Mac OS repeats to fill an area, for example the desktop. They are kept as resources in the resource fork of a file, either as 8 by 8 pixels in black and white or as a larger picture in colour.

## How to recognise it

There is no signature. The resource type says what the record is. The type of the single pattern is `PAT ` with a space at the end, and its data are always 8 bytes long.

## Versions and variants

| Type | Content |
|---|---|
| `PAT ` | one pattern of 8 x 8 pixels, 1 bit |
| `PAT#` | a list of them |
| `ppat` | one pattern in colour, of any size |
| `ppt#` | a list of `ppat` patterns |

## What opens it

| Program | What it does |
|---|---|
| [resource_dasm](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md) | Turns all four types into pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Pattern Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-194.html), [The Pattern List Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-195.html) and [The Pixel Pattern Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-266.html), in Apple's *Inside Macintosh: Imaging With QuickDraw*, 1996.
- [ResourceFile.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFile.cc) and [ResourceFormats.hh](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFormats.hh), the reader of resource_dasm.

## Samples

None recorded yet.

## Original software

Apple's ResEdit was the usual editor.

## Related formats

- [Macintosh icon resources](../m/mac-icon-resources.md) has the layout of the pixel map and the colour table that a `ppat` uses.
- [Macintosh cursor resources](../m/mac-cursor-resources.md) is laid out in nearly the same way.

## Technical specification

All numbers are big endian. Rows run from the top down, and the highest bits of a byte are the pixel on the left.

**`PAT `**: 8 bytes, one for each row. 1 is black.

**`PAT#`**: the number of patterns in 2 bytes, then 8 bytes for each.

**`ppat`**. All places count from the start of the resource.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind: 0 black and white, 1 with a colour table, 2 seems to be a pattern without a table |
| 2 | 4 | place of the pixel map |
| 6 | 4 | place of the colour pixels |
| 10 | 4 | used in memory only |
| 14 | 2 | used in memory only |
| 16 | 4 | used in memory only |
| 20 | 8 | black-and-white pattern of 8 x 8 pixels |

The [pixel map](../m/mac-icon-resources.md) has 50 bytes, and at offset 42 it gives the place of the colour table. The colour pixels lie before the table: Apple works out their length as the place of the table minus the place of the pixels.

**`ppt#`**: the number of patterns in 2 bytes, then the place of each pattern in 4 bytes, counted from the start of the resource, then the patterns, each laid out like a `ppat`. Its own places count from the start of that pattern.

## Open questions and notes

- The author of resource_dasm doesn't know whether kind 2 is ever stored in a file, and shows its black-and-white pattern instead. The same program reads kind 3 like kind 1. What kind 3 means is not known.
- Only one description was found for `ppt#`, the code of resource_dasm.

## Sources

- Date: [QuickDraw](https://en.wikipedia.org/wiki/QuickDraw), Wikipedia.
- [The Pattern Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-194.html)
- [The Pattern List Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-195.html)
- [The Pixel Pattern Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-266.html)
- [ResourceFile.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFile.cc)
- [ResourceFormats.hh](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFormats.hh)
