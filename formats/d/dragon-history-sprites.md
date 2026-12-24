---
id: dragon-history-sprites
name: "Dragon History sprites and fonts"
also_known_as: ["Dračí Historie", "DFW", "FON"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dfw", "fon"]
mime_types: []
platforms: ["DOS"]
developers: ["NoSense"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Dragon History sprites and fonts

The pictures of Dračí Historie (Dragon History), a Czech adventure game of 1995. Sprites, items and palettes are entries of the game's archives, which end in `.DFW`. The two fonts are files of their own.

## How to recognise it

The archives start with `BAR!`, or have the letters `BS` at offset 4. The sprites inside have no mark: width, height, then width × height bytes.

## Versions and variants

There are two archive formats. Only `HRA.DFW`, with the icons, is known to use the one with `BS`.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/draci/sprite.cpp), [`barchive.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/draci/barchive.cpp) with a description of both archives, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/draci/font.cpp) with one of the fonts, and [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/draci/animation.cpp) for the animations
- One search for another description found none.

## Samples

None recorded yet.

## Original software

Dragon History (also Dračí Historie), DOS, 1995.

## Related formats

None known.

## Technical specification

All numbers are little-endian.

**Sprite:** 16-bit width, 16-bit height, then one byte a pixel by columns: the left column from top to bottom, then the next. The palettes are entries of `PALETY.DFW`, with 256 × red, green, blue from 0 to 63.

**Archive with `BAR!`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BAR!` |
| 4 | 2 | number of entries |
| 6 | 4 | offset of the table at the end |

Each entry has 6 bytes before its data: packed length and original length (16 bits each), kind of packing, and a check byte, which is all bytes of the data combined with XOR. The table at the end lists the offsets of all entries (32 bits each), counted from the start of the file to the 6 bytes, and then its own offset. ScummVM reads the data as they are, without any unpacking.

**Archive with `BS`:** number of entries, size of the table (16 bits each) and `BS`. The table has 6 bytes for each entry: packed size (16 bits) and offset (32 bits). An entry starts with its unpacked size, its packed size (16 bits each) and a marker byte. The packed size in the table is 3 larger, because it includes the second size and the marker. In the data after that, the marker byte is followed by a count and a byte to repeat; all other bytes stand for themselves.

**Font (`Small.fon`, `Big.fon`):** a byte for the greatest width and one for the height, 138 bytes with the width of each character, then the characters one after another, height × greatest width bytes each, by rows. The first character is the space.

**Animation:** a list of sprites with their places and times. It starts with 5 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of frames |
| 1 | 2 | not used by the reader |
| 3 | 1 | not 0: the animation starts again at its end |
| 4 | 1 | not 0: each place counts from the one before |

Then come 19 bytes for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the sprite, counted from 1 |
| 2 | 4 | x and y, signed |
| 6 | 4 | width and height to scale to; 0 means the size of the sprite |
| 10 | 1 | not 0: mirrored |
| 11 | 2 | number of a sound, counted from 1; 0 means none |
| 13 | 2 | frequency of the sound |
| 15 | 2 | time the frame stays, in hundredths of a second |

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.scummvm.org/index.php/Dragon_History>
- [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/draci/sprite.cpp)
- [`barchive.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/draci/barchive.cpp)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/draci/font.cpp)
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/draci/animation.cpp)
