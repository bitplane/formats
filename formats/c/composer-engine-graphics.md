---
id: composer-engine-graphics
name: "Magic Composer pictures and animation (RSC)"
also_known_as: ["LBRC", "BMAP", "Magic Tales graphics"]
kinds: ["game graphics, sprite or bitmap font", "animation", "document, catalogue or container"]
extensions: ["rsc"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Animation Magic"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the first games"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Magic Composer pictures and animation (RSC)

The graphics of the interactive story books Magic Tales by Animation Magic (from 1995), such as Baba Yaga and the Magic Geese, and of Darby the Dragon and Gregory and the Hot Air Balloon. Pictures, palettes, animations and sounds are pieces of an archive, each known by a name of four letters and a number.

## How to recognise it

A newer archive starts with `LBRC`. The older kind has no signature. Pieces inside have none either; the archive gives their type.

## Versions and variants

| Piece | Content |
|---|---|
| `BMAP` | picture |
| `CTBL` | palette |
| `ANIM` | animation |
| `PIPE` | a long animation whose pictures come frame by frame |
| `WAVE` | sound |
| `SCRP`, `EVNT`, `VARI`, `BUTN`, `RAND`, `AMBI`, `ACEL` | scripts, events, buttons and so on |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/composer/resource.cpp) (archive), [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/composer/graphics.cpp) and [`graphics.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/composer/graphics.h) (pictures and animation)

## Samples

- [Baba Yaga and the Magic Geese](https://archive.org/details/babayagawin): `BABAYAGA/MENU/CREDITS.RSC` of 14 September 1995 in `BABAYAGA.iso` (not opened)
- [Darby the Dragon](https://archive.org/details/DARBY): `DATA/PAGE01.RSC` of 18 May 1996 (not opened)

## Original software

- [Baba Yaga and the Magic Geese](https://archive.org/details/babayagawin), 1995, the CD, for Windows
- [The Little Samurai](https://archive.org/details/SAMWIN), 1995, the CD, for Windows
- [Imo and the King](https://archive.org/details/IMOWIN), 1995, for Windows
- [Darby the Dragon](https://archive.org/details/DARBY), 1996, for Windows
- [Gregory and the Hot Air Balloon](https://archive.org/details/gregory-and-the-hot-air-balloon_202401), 1996, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first, also on the Macintosh. Names of four letters are stored as they are read.

**Archive**

| | Newer | Older |
|---|---|---|
| Start | `LBRC`, header size (4), zero (4), number of types (2), unknown (2) | header size (4), number of types (2) |
| For each type | name (4), place of its table (4), counted from offset 16 | the same, counted from offset 6 |
| Record in a table | place in the file (4), size (4), number (2), flags (2), unused (4) | number (2), place (4), size (4), flags (2) |
| Place counts from | start of the file | the header size, which is added to it |
| End of a table | a place of 0 | a number of 0 |

**Palette (`CTBL`)**: the number of colours (2 bytes, at most 256), then red, green and blue for each, from 0 to 255.

**Picture (`BMAP`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind of packing |
| 2 | 2 | height |
| 4 | 2 | width |
| 6 | 4 | size of the data |
| 10 | | the data |

Every pixel is one byte, and the bottom row comes first.

| Kind | Data |
|---|---|
| 0 | not packed |
| 1 | 16 colours in runs |
| 3 | repeats after a mark |
| 4 | runs, and these packed again as in kind 5 |
| 5 | repeats with flag bits |

*Kind 1.* First come 16 bytes, the palette places of the 16 colours; the size of the data does not count them. A byte then holds two pixels, the upper half first. If the upper half is 15, it is a run: the lower half is the colour, and the next byte plus 3 is the length. Colour 15 can therefore only stand in a run or in a lower half.

*Kind 3.* Any byte but 0xFF is a pixel. After 0xFF comes a count byte. If it is below 0x80, a distance of one byte follows. If not, 0x80 is taken off and a distance of 2 bytes follows. (Count + 4) pixels are copied from (distance + 1) pixels back.

*Kind 5.* Flag bits come from numbers of 2 bytes, lowest bit first. A new number is read from the data when a bit is needed and none is left.

| Bits | Meaning |
|---|---|
| 1 | the next byte is a pixel |
| 0, 0, then two bits | copy (the two bits, upper one first, + 2) pixels. The next byte + 1 is how far back |
| 0, 1 | two bytes, A and B. The distance back is A + 32 × (B without its lowest 3 bits) + 1. If the lowest 3 bits of B are not 0, the length is these + 2. If they are 0, a third byte is the length, and 0 there is the end |

*Kind 4.* The data starts with the unpacked size (4 bytes), then goes on as in kind 5. The result is:

| Size | Meaning |
|---|---|
| 1 | number of colours |
| 1 each | palette places of the colours |
| 2 | size of a block that the reader skips |
| | this block |
| | the runs, row by row |

In a run the low 7 bits of a byte are the number of the colour in the list. Without 0x80 it is one pixel. With 0x80 a length byte follows, and 0 there fills the rest of the row.

**Animation (`ANIM`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of tracks |
| 4 | 4 | number of frames |
| 8 | 4 | unknown |
| 12 | 6 each | for each track: what it does (2), priority (2), and for pictures (2) a number of frames that are still to come: a picture drawn at that moment stays when the animation ends |
| | | the data of all tracks, mixed |

What a track does: 1 event, 2 sound, 3 start another animation, 4 picture.

In every frame each track in turn reads a number of 2 bytes, unless it is waiting. 0xFFFF means wait: the next 2 bytes are the number of frames, this one included. For a picture track any other number is the number of the `BMAP` to show, followed by its x and y (2 bytes each, with a sign), from the place of the animation. 0 takes the picture away.

**`PIPE`**

The older kind starts with `PIPE`, the number of frames (4 bytes), a number of scripts (2) and their numbers (2 each). Each frame is:

| Size | Meaning |
|---|---|
| 4 | `FRME` |
| 2 | number of pictures |
| 4 | size of the picture data |
| 4 | size of the sound data |
| 10 each | for each picture: number (2), size (4), place in the picture data (4) |
| | picture data, each piece like a `BMAP` |
| | sound data |

In the newer kind a frame is a number of types (4 bytes). Each type has its name, the number of pieces (4), a record of 12 bytes for each piece (place, size, number, unknown), and the pieces one after the other. Pieces with the same number are joined.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- The name of the engine, Composer, is the one ScummVM uses.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Magic_Tales>
- [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/composer/resource.cpp), [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/composer/graphics.cpp)
- Names of the games: [`detection.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/composer/detection.cpp)
- [`graphics.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/composer/graphics.h)
