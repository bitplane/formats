---
id: mac-cursor-resources
name: "Macintosh cursor resources"
also_known_as: ["CURS", "crsr", "acur"]
kinds: ["icon or cursor"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Apple"]
first_released: "<=1987"
date_basis: "sourced limit: Color QuickDraw came with the Macintosh II in 1987, Wikipedia; the black-and-white cursor is older"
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

# Macintosh cursor resources

The mouse pointers of the classic Mac OS, kept as resources in the resource fork of a file. `CURS` is black and white, `crsr` has colours, and `acur` lists the pictures of a moving pointer.

## How to recognise it

There is no signature. The resource type says what the record is. A `CURS` is always 68 bytes long. A `crsr` begins with `80 01`, or with `80 00` if it is only black and white.

## Versions and variants

| Type | Content |
|---|---|
| `CURS` | 16 x 16 pixels, 1 bit, with a mask |
| `crsr` | the same, and a colour picture with its own colour table |
| `acur` | no picture, only the numbers of the `CURS` resources to show one after the other |

## What opens it

| Program | What it does |
|---|---|
| [resource_dasm](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md) | Turns `CURS` and `crsr` into pictures and `acur` into a text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Cursor Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-402.html), [The Color Cursor Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-403.html) and [The Animated Cursor Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-404.html), in Apple's *Inside Macintosh: Imaging With QuickDraw*, 1996.
- [Cursor](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-375.html), in the same book, says what the mask does.
- [ResourceFile.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFile.cc) and [ResourceFormats.hh](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFormats.hh), the reader of resource_dasm.

## Samples

None recorded yet.

## Original software

Apple's ResEdit was the usual editor.

## Related formats

- [Macintosh icon resources](../m/mac-icon-resources.md) has the layout of the pixel map and the colour table that a `crsr` uses.
- [Macintosh pattern resources](../m/mac-pattern-resources.md) is laid out in nearly the same way as a `crsr`.

## Technical specification

All numbers are big endian. Rows run from the top down, 2 bytes each, and the highest bit is the pixel on the left.

**`CURS`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | picture, 1 is black |
| 32 | 32 | mask |
| 64 | 2 | hot spot, row |
| 66 | 2 | hot spot, column |

| Picture | Mask | On the screen |
|---|---|---|
| 0 | 1 | white |
| 1 | 1 | black |
| 0 | 0 | the screen shows through |
| 1 | 0 | the pixel on the screen is turned round, black becomes white |

**`crsr`**. All places count from the start of the resource.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `8001` for a colour cursor, `8000` for black and white |
| 2 | 4 | place of the pixel map |
| 6 | 4 | place of the colour pixels |
| 10 | 4 | used in memory only |
| 14 | 2 | used in memory only |
| 16 | 4 | reserved |
| 20 | 32 | black-and-white picture |
| 52 | 32 | mask |
| 84 | 2 | hot spot, row |
| 86 | 2 | hot spot, column |
| 88 | 4 | place of the colour table |
| 92 | 4 | number of the resource |

The [pixel map](../m/mac-icon-resources.md) has 50 bytes, and at offset 42 it also gives the place of the colour table. The pixels are not packed: a row has as many bytes as the pixel map says.

**`acur`**. Apple lists these parts in this order: number of cursors, the next one to show (reserved), and then for each step the number of the `CURS` and a reserved field. The sizes of the fields are not in the text of the book.

## Open questions and notes

- The black-and-white picture is there for screens with 1 or 2 bits a pixel.
- resource_dasm takes the place of the colour table from the pixel map, not from offset 88.

## Sources

- Date: [QuickDraw](https://en.wikipedia.org/wiki/QuickDraw), Wikipedia.
- [The Cursor Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-402.html)
- [The Color Cursor Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-403.html)
- [The Animated Cursor Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-404.html)
- [Cursor](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-375.html)
- [ResourceFile.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFile.cc)
- [ResourceFormats.hh](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFormats.hh)
