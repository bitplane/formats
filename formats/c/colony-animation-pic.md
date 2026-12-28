---
id: colony-animation-pic
name: "The Colony animation (PIC)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["pic"]
mime_types: []
platforms: ["Classic Mac OS", "DOS"]
developers: ["David Alan Smith"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the game"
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

# The Colony animation (PIC)

The close-up scenes of The Colony (1988), such as a desk, a lift or a space suit. One file holds a whole scene: the pattern behind it, a fixed picture, all moving parts with their masks, and which part stands where. Every picture has one bit for a pixel.

## How to recognise it

There is no signature, and nothing in the file says on which computer it belongs. The files end in `.pic` on DOS. On the Macintosh they have no ending and some have a longer name: `spacesuit` for `suit`, `elevator` for `elev`, `slideshow` for `slides`, `lifter` for `lift` and `teleporter` for `tele`.

## Versions and variants

| | DOS | Macintosh |
|---|---|---|
| Numbers | low byte first | high byte first |
| Rectangle | left, top, right, bottom | top, left, bottom, right |
| Start of a picture | 10 bytes | 14 bytes |
| Bit 1 | white | black |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/colony/animation.cpp)

## Samples

None recorded yet.

## Original software

- [The Colony](https://archive.org/details/TheColony_Macintosh), David Alan Smith, 1988, a disk for Classic Mac OS

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes and a sign, unless something else is said. A rectangle is four of them.

| Size | Meaning |
|---|---|
| 8 | pattern for the upper part of the scene, 8 × 8 pixels, a byte for each row |
| 8 | pattern for the lower part |
| 2 | first row of the lower part |
| 2 | not 0: a fixed picture follows |
| 8, 8 | only then: clip rectangle and place of the fixed picture |
| | only then: its mask, and after that the picture |
| 2 | number of pictures |
| 2 | not used by the reader |
| | the pictures |
| 2 | number of parts |
| 2 | not used by the reader |
| | the parts |

A scene is 416 × 264 pixels. The pattern starts at its top left corner and repeats every 8 pixels both ways.

**Picture entry**: the picture, its mask, a flag "used" (2 bytes), a clip rectangle and a place rectangle. The order is the other way round than for the fixed picture, where the mask comes first.

**Part**: a thing in the scene that can have several looks.

| Size | Meaning |
|---|---|
| 2 | number of looks |
| 6 each | for every look: number of the picture, x, y |
| 8 | bounds |
| 2 | visible |
| 2 | look at the start, counted from 0 |
| 2, 2 | x and y |
| 2, 2, 2 | a second set of look, x and y |
| 1, 1, 1 | type, frozen, locked |
| 2, 2, 2 | link, key, lock |

A part is drawn at its own place, plus the place of the look, plus the left top corner of the clip rectangle of the picture.

**One picture or mask**

| | DOS | Macintosh |
|---|---|---|
| Start | width, height, alignment, bytes in a row (2 bytes each), bits and planes (1 byte each) | 4 unused bytes, bytes in a row (2), rectangle (8), which gives width and height |
| Then | flag "packed" (2 bytes) | the same |
| Packed | packed size (4 bytes), full size (4 bytes), pairs of count and value | the same |
| Not packed | size (4 bytes), then the bytes | the same |

Rows go from the top, and the highest bit is the leftmost pixel. Where the bit in the mask is 0, the background shows. A count is the plain number of repeats, with nothing added.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- ScummVM can put colours on the Macintosh pictures. The colours are not in the file: the program has a list for each scene, and gives the bits that are 0 the colour of the part.
- The reader sets one bit and one plane for the Macintosh and doesn't look at these two bytes on DOS.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/The_Colony_(video_game)>
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/colony/animation.cpp)
