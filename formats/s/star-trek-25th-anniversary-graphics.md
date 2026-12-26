---
id: star-trek-25th-anniversary-graphics
name: "Star Trek: 25th Anniversary graphics"
also_known_as: ["Star Trek: Judgment Rites graphics", "Interplay Star Trek BMP"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["bmp", "anm", "ban", "xor", "pal", "pri", "lut", "fnt"]
mime_types: []
platforms: ["DOS", "Amiga", "Classic Mac OS"]
developers: ["Interplay"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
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

# Star Trek: 25th Anniversary graphics

The pictures of Star Trek: 25th Anniversary, an adventure game by Interplay. Pictures end in `.BMP`, but they have nothing to do with the bitmaps of Windows. Judgment Rites, the next game, has the same kind of pictures.

## How to recognise it

A `.BMP` here has no signature. It starts with four 2-byte numbers, x and y offset, width and height, and is 8 + width × height bytes long. A Windows bitmap would start with the letters `BM`. In the game all files are packed into `DATA.001`, listed in `DATA.DIR`.

## Versions and variants

| File | What it is |
|---|---|
| `.BMP` | a picture or sprite |
| `.PAL` | palette of 256 colours |
| `.PRI` | priority map of a room |
| `.LUT` | table of 256 colour numbers |
| `.ANM` | animation: a list of pictures |
| `.BAN` | animation in the background |
| `.XOR` | the difference between the faces of two people |
| `.FNT` | font |

Numbers are big-endian on the Amiga, little-endian elsewhere.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the pictures while the game runs |
| [BMP2BMP](https://github.com/mattseabrook/BMP2BMP) | turns the pictures into Windows bitmaps and back |
| [st25a](https://github.com/discully/st25a) | Python tools that take the files out of the game and convert pictures and animations |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archive and shows the pictures, with `PALETTE.PAL` if there is no palette of the same name |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Deniz Oezmen: [description of the picture files](https://github.com/mattseabrook/BMP2BMP/blob/b01d59d052fd566df9116e8e5db91be47de4c31f/2005/README.md) for his tool BMP2BMP, with the palette that goes with each. It covers Judgment Rites too
- st25a: [`Image.py`](https://github.com/discully/st25a/blob/175ced3f8b6752c95506443f02cd7142f856085c/ST25A/Image.py), [`Animation.py`](https://github.com/discully/st25a/blob/175ced3f8b6752c95506443f02cd7142f856085c/ST25A/Animation.py), [`LZSS.py`](https://github.com/discully/st25a/blob/175ced3f8b6752c95506443f02cd7142f856085c/ST25A/LZSS.py) and [`Index.py`](https://github.com/discully/st25a/blob/175ced3f8b6752c95506443f02cd7142f856085c/ST25A/Index.py)
- ScummVM: [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/bitmap.cpp), [`actors.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/actors.cpp), [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/resource.cpp), [`lzss.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/lzss.cpp) and [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/font.cpp)
- [startrek25_rtools](https://github.com/Stewmath/startrek25_rtools/tree/50d78392a80a9609c65dc421ccd4d101fc2ce3b7): more scripts for the files of the game
- [Game Extractor, `Viewer_001_2_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_001_2_BMP.java): the pictures and the palette

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

### Picture (BMP)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | x offset |
| 2 | 2 | y offset |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | pixels, one byte each, top row first |

Colour 0 is clear in sprites. Oezmen notes that the high bits of the offsets are sometimes set, and that the reason is not known.

### Palette (PAL), priorities (PRI)

A palette is 256 × 3 bytes of 6 bits each; on the Amiga they are 8 bits. The picture doesn't name its palette. According to Oezmen it is `PALETTE.PAL` for all but `BRIDGE.BMP`, which uses `BRIDGE.PAL`, and `GOLDLOGO.BMP`, which uses `GOLD.PAL`.

A priority map has 4 bits for each pixel of the 320 × 200 screen, 32,000 bytes, high half first.

### Animations (ANM, BAN)

An `.ANM` file is a row of records of 22 bytes: the name of a picture (10 bytes, padded with spaces), then x, y, priority and the time to show it, 2 bytes each, then 4 bytes, the numbers of four records of which the game picks one by chance to go on.

A `.BAN` file changes parts of the background. Each step has the place on the screen as y × 320 + x, a number of runs, and a rectangle, 2 bytes for each number. Then come the runs, starting with a signed byte *b*:

- `80`: move on by the number in the next 2 bytes
- below 0: the next byte is repeated 1 − *b* times
- 0 and up: *b* + 1 plain pixels follow

Pixel 0 leaves the screen as it is. The place `FFFF` starts the animation again.

### Crew pictures (XOR)

Many poses of the crew are stored only for McCoy. For the others the game shifts the colours of the uniform, `A8` to `AF`, by +8 for Kirk and −8 for a guard in red. Then it changes the face: the `.XOR` file has x, y, width and height, then a byte for each pixel to combine by exclusive or. ScummVM reads the four numbers as 2 bytes each, st25a as 1 byte each.

### Font (FNT)

128 characters of 64 bytes: 8 × 8 pixels, one byte each.

### Archive

`DATA.DIR` has entries of 14 bytes: 8 for the name, 3 for the ending, 3 for the offset in `DATA.001`. If the top bit of the offset is set, it stands for several files with names that count up: the low 16 bits are a place in `DATA.RUN` and the 7 bits above are the number of files. At that place are 3 bytes with the offset of the first file in `DATA.001`, then 2 bytes for each further file, to be added to the offset before. The last character of the name counts up. On the Amiga the offsets are big-endian and the file is called `data.000`, on the Macintosh `Star Trek Data`.

A file in `DATA.001` starts with its size and its packed size, 2 bytes each. The packing is LZSS with a window of 4,096 bytes: a byte holds 8 flags, low bit first. 1 stands for a plain byte. 0 stands for a 2-byte number, little-endian on the Amiga too: the low 4 bits plus 3 are the length, and the high 12 bits say how far back to copy from. The DOS demo has entries of 20 bytes and does not pack.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Trek:_25th_Anniversary_%28computer_game%29> (the game came out in 1992)
- [description of the picture files](https://github.com/mattseabrook/BMP2BMP/blob/b01d59d052fd566df9116e8e5db91be47de4c31f/2005/README.md)
- [`Image.py`](https://github.com/discully/st25a/blob/175ced3f8b6752c95506443f02cd7142f856085c/ST25A/Image.py)
- [`Animation.py`](https://github.com/discully/st25a/blob/175ced3f8b6752c95506443f02cd7142f856085c/ST25A/Animation.py)
- [`LZSS.py`](https://github.com/discully/st25a/blob/175ced3f8b6752c95506443f02cd7142f856085c/ST25A/LZSS.py)
- [`Index.py`](https://github.com/discully/st25a/blob/175ced3f8b6752c95506443f02cd7142f856085c/ST25A/Index.py)
- [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/bitmap.cpp)
- [`actors.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/actors.cpp)
- [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/resource.cpp)
- [`lzss.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/lzss.cpp)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/startrek/font.cpp)
- [startrek25_rtools](https://github.com/Stewmath/startrek25_rtools/tree/50d78392a80a9609c65dc421ccd4d101fc2ce3b7)
- [Game Extractor, `Viewer_001_2_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_001_2_BMP.java)
