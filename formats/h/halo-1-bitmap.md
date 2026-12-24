---
id: halo-1-bitmap
name: "Halo bitmap tag"
also_known_as: ["Halo: Combat Evolved bitmap"]
kinds: ["texture"]
extensions: ["bitmap"]
mime_types: []
platforms: ["Windows"]
developers: ["Bungie"]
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
needs: ["date", "samples", "specification"]
---

# Halo bitmap tag

The textures of the first Halo, as the game's editing kit keeps them. A file can hold many pictures: flat ones, cube maps, stacks of slices, and sheets of sprites with the frames of an animation. It can also keep the picture from which they were made.

## How to recognise it

`bitm` at offset 36 and `blam` at offset 60.

## Versions and variants

- The Xbox game stores plain pixels in a turned order, see below.
- The version of the game in the Master Chief Collection adds the format BC7, and brings back the ones with 8 bits, which the first versions for the PC could not show.

## What opens it

| Program | What it does |
|---|---|
| [invader](https://github.com/SnowyMouse/invader) | free tools for making tags. `invader-bitmap` makes this tag from TIFF, PNG, TGA and BMP |
| [Reclaimer](https://github.com/Sigmmma/reclaimer) | library for tags, used by the editor Mozzarilla |
| Tool, Guerilla | the game's own editing kit |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [c20: bitmap tag](https://c20.reclaimers.net/h1/tags/bitmap/)
- invader: [layout](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/tag/hek/definition/bitmap.json), [checks and Xbox order](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/tag/parser/compile/bitmap/compile.cpp), [turned order](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/bitmap/swizzle.cpp)
- Reclaimer: [`bitm.py`](https://github.com/Sigmmma/reclaimer/blob/a0a56ca7e95957e4cef165f606ae6ab6b659113a/reclaimer/hek/defs/bitm.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Halo font tag](../h/halo-1-font.md): the same header, described there
- [DirectDraw Surface](../d/directdraw-surface.md)

## Technical specification

Numbers have the high byte first. The pixels themselves have the low byte first, as the PC needs them. The first 64 bytes are the header that all tags have, here with `bitm` and version 7.

**Bitmap, 108 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 64 | 2 | kind: 0 flat, 1 slices, 2 cube maps, 3 sprites, 4 for menus |
| 66 | 2 | wanted format: 0 DXT1, 1 DXT3, 2 DXT5, 3 16 bits, 4 32 bits, 5 grey, 6 BC7 |
| 68 | 2 | use: 0 blending, 1 normal, 2 height map, 3 detail, 4 light, 5 directions |
| 70 | 2 | flags |
| 72 | 12 | float values: fading of details, sharpening, height of bumps |
| 84 | 2 | size of a sheet for sprites: 0 is 32 × 32, up to 6 for 2048 × 2048 |
| 86 | 2 | number of sheets |
| 88 | 4 | width and height of the original picture |
| 92 | 20 | original picture |
| 112 | 20 | pixels |
| 132 | 8 | float values: blur, shift of the opacity |
| 140 | 2 | number of smaller copies to make, 0 for all |
| 142 | 2 | background of sprites: 0 black, 1 white, 2 grey |
| 144 | 2 | space between sprites |
| 146 | 2 | not used |
| 148 | 12 | sequences |
| 160 | 12 | pictures |

Fields of 12 and 20 bytes start with a number of entries or bytes. Their content follows after the 108 bytes in this order.

**Original picture.** The size after unpacking (4 bytes), then a zlib stream. It unpacks to pixels of 4 bytes.

**Sequence, 64 bytes.** A name (32), the number of its first picture (2), a count of pictures (2), 16 bytes not used, and a list of sprites (12). A sprite has 32 bytes: the number of its picture (2), 6 bytes not used, and six float values: left, right, top, bottom, and the point x, y around which it is placed.

**Picture, 48 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `bitm` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | number of slices, else 1 |
| 10 | 2 | 0 flat, 1 slices, 2 cube map, 3 white |
| 12 | 2 | format |
| 14 | 2 | flags: 1 sides are powers of 2, 2 packed in blocks, 4 with palette, 8 turned order, 16 rows, 32 directions |
| 16 | 4 | point x, y for placing |
| 20 | 2 | number of smaller copies, without the picture itself |
| 22 | 2 | not used |
| 24 | 4 | offset in the pixels |
| 28 | 20 | used in the finished game only |

| Format | Pixels |
|---|---|
| 0 | opacity, 8 bits |
| 1 | grey, 8 bits |
| 2 | 8 bits, both grey and opacity |
| 3 | grey and opacity, 8 bits each |
| 6 | 16 bits: 5 red, 6 green, 5 blue |
| 8 | 16 bits: 1 opacity, then 5 each |
| 9 | 16 bits: 4 each, opacity highest |
| 10 | 32 bits: blue, green, red, not used |
| 11 | 32 bits: blue, green, red, opacity |
| 14, 15, 16 | DXT1, DXT3, DXT5 |
| 17 | 8 bits, a fixed palette of directions for bumps |
| 18 | BC7 |

The largest picture comes first, then the smaller copies, each half as wide and high. In a cube map all six sides of one size come together, then the six of the next. DXT copies always take up whole blocks of 4 × 4 pixels.

**On the Xbox.** When the game is built for the Xbox, plain pixels are put into a turned order: a square is cut into four quarters, top left, top right, bottom left, bottom right, and each of them again. This isn't done for pictures for menus. Each side of a cube map then has its own copies behind it, and the second and third sides change places. Copies in DXT that are smaller than 4 × 4 are left out. Each picture, or side, is filled up to 128 bytes. A tag file must never have the flag for the turned order.

## Open questions and notes

- The palette of format 17 is part of invader's source and is not repeated here.
- The three sources agree on the layout. The editing kit allows 2048 pictures in a file, and invader up to 65536.
- The order on the Xbox is taken from invader, which builds the files that the game reads.

## Sources

- Date: no source
- <https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/tag/hek/class/bitmap.cpp>
- [c20: bitmap tag](https://c20.reclaimers.net/h1/tags/bitmap/)
- [layout](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/tag/hek/definition/bitmap.json)
- [checks and Xbox order](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/tag/parser/compile/bitmap/compile.cpp)
- [turned order](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/bitmap/swizzle.cpp)
- [`bitm.py`](https://github.com/Sigmmma/reclaimer/blob/a0a56ca7e95957e4cef165f606ae6ab6b659113a/reclaimer/hek/defs/bitm.py)
