---
id: creatures-sprites
name: "Creatures sprites (SPR, S16, C16, BLK)"
also_known_as: ["Creatures S16", "Creatures C16"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr", "s16", "c16", "blk"]
mime_types: []
platforms: ["Windows"]
developers: ["CyberLife Technology", "Creature Labs"]
first_released: "<=1996"
date_basis: "sourced limit: the first game of the series, which uses SPR"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "MIME type"]
---

# Creatures sprites (SPR, S16, C16, BLK)

Pictures of the Creatures games, in which the player raises small animals. A file holds many pictures: the parts of a creature, objects and backgrounds. SPR is the format of the first game with 256 colours. Creatures 2 uses S16, which has 16 bits for a pixel. C16 is S16 with packed empty areas, and BLK holds one large background.

## How to recognise it

None of the kinds has a signature. An S16 or BLK file starts with the 32-bit number 0 or 1. A C16 file starts with 2 or 3.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [openc2e](https://github.com/openc2e/openc2e) | open copy of the games' engine (C++); reads all four kinds |

## Documentation

- openc2e's readers: [`sprImage.cpp`](https://github.com/openc2e/openc2e/blob/dfcd46f2d6748f6fedc8ba61c3269bdf02956786/src/fileformats/sprImage.cpp), [`s16Image.cpp`](https://github.com/openc2e/openc2e/blob/dfcd46f2d6748f6fedc8ba61c3269bdf02956786/src/fileformats/s16Image.cpp), [`c16Image.cpp`](https://github.com/openc2e/openc2e/blob/dfcd46f2d6748f6fedc8ba61c3269bdf02956786/src/fileformats/c16Image.cpp), [`blkImage.cpp`](https://github.com/openc2e/openc2e/blob/dfcd46f2d6748f6fedc8ba61c3269bdf02956786/src/fileformats/blkImage.cpp)
- [Parsing Creatures 2 .S16 files](https://sheeslostknowledge.blogspot.com/2014/02/parsing-creatures-2-s16-files.html), 2014: the fields and a small reader in Python

## Samples

None recorded yet.

## Original software

- [Creatures 3](https://archive.org/details/creatures-3-usa) (1999), Creature Labs

## Related formats

None known.

## Technical specification

From openc2e's source. Numbers have the low byte first.

**S16 and C16**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | flags: bit 0 set for 5, 6 and 5 bits of red, green and blue, else 5 bits each; bit 1 set in C16 |
| 4 | 2 | number of pictures |
| 6 | | a header for each picture |

The header of a picture has 8 bytes: place of the pixels (4), width (2) and height (2). In C16 the place of every further row follows, 4 bytes each. Black is transparent.

An S16 file holds the pixels as they are. In C16 a row is a list of 16-bit values. The lowest bit says what follows, and the other bits are a count. With 0 that number of pixels is transparent. With 1 that number of pixels follows. The value 0 ends the row, and one more 0 ends the picture.

**BLK** has the same flags, then the width and height in blocks (2 bytes each) and the number of blocks. A block has 128 by 128 pixels. Its header is the same as in S16, but the real place is 4 bytes after the one that is given. The blocks go down the first column, then the next one.

**SPR** starts with the number of pictures (2 bytes) and then has the same headers of 8 bytes. A pixel is one byte. The palette is part of the game. openc2e also knows an older kind from a test version of the game, with a place of 2 bytes, and 1 byte each for width and height.

## Open questions and notes

None recorded yet.

## Sources

- Date and makers: [Creatures](https://en.wikipedia.org/wiki/Creatures_(video_game_series)), Wikipedia
- [`sprImage.cpp`](https://github.com/openc2e/openc2e/blob/dfcd46f2d6748f6fedc8ba61c3269bdf02956786/src/fileformats/sprImage.cpp)
- [`s16Image.cpp`](https://github.com/openc2e/openc2e/blob/dfcd46f2d6748f6fedc8ba61c3269bdf02956786/src/fileformats/s16Image.cpp)
- [`c16Image.cpp`](https://github.com/openc2e/openc2e/blob/dfcd46f2d6748f6fedc8ba61c3269bdf02956786/src/fileformats/c16Image.cpp)
- [`blkImage.cpp`](https://github.com/openc2e/openc2e/blob/dfcd46f2d6748f6fedc8ba61c3269bdf02956786/src/fileformats/blkImage.cpp)
- [Parsing Creatures 2 .S16 files](https://sheeslostknowledge.blogspot.com/2014/02/parsing-creatures-2-s16-files.html)
