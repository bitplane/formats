---
id: cinematique-graphics
name: "Cinématique pictures (Future Wars, Operation Stealth)"
also_known_as: ["PI1", "PRC", "ANI", "MSK", "SPL", "SET"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pi1", "ani", "msk", "spl", "set"]
mime_types: []
platforms: ["Amiga", "Atari ST", "Atari STE", "DOS"]
developers: ["Delphine Software"]
first_released: "<=1989"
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

# Cinématique pictures (Future Wars, Operation Stealth)

Backgrounds, sprites and masks of Delphine's first two adventure games, Future Wars (1989) and Operation Stealth (1990). They were made with the same engine, Cinématique, and all versions keep the numbers and the bit planes in the order of the Atari ST and Amiga, also on the PC.

## How to recognise it

There are no marks except in `SET` files, which start with `SET`. In the background files the first 16-bit number is the number of bits a pixel: 8 for 256 colours, and a file without 8 has 16 colours and takes 32,034 bytes. The big-endian numbers help to tell them apart from other PC files.

Some `.ANI` files are really `SET` files, so look at the start and not at the name.

## Versions and variants

Future Wars has only 16 colours. Operation Stealth has both kinds, and only it uses `SET` files.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays both games from their original files |
| [scummvm-tools](https://github.com/scummvm/scummvm-tools) | `extract_cine` takes the files out of the archives; it doesn't convert them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`anim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cine/anim.cpp) and [`anim.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cine/anim.h) for sprites and masks, [`bg.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cine/bg.cpp) and [`gfx.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cine/gfx.cpp) for backgrounds
- One search for a description other than ScummVM's found none.

## Samples

None recorded yet.

## Original software

Future Wars (also Time Travelers: The Menace) and Operation Stealth (also James Bond 007: The Stealth Affair), both for Amiga, Atari ST and DOS.

## Related formats

- [Gods pictures (packed PI1)](../g/gods-pi1.md): another game that uses the ending `.PI1` for its own pictures

## Technical specification

All numbers are big-endian.

**Background, 16 colours**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | bits a pixel, anything but 8 |
| 2 | 32 | 16 colours in the form of the Atari ST: 0x0RGB with values from 0 to 7 |
| 34 | 32,000 | 320 × 200 pixels |

The pixels are stored like a low resolution screen of the Atari ST: four 16-bit words for each 16 pixels, one for each bit of the colour number, the lowest first. The leftmost pixel is the highest bit.

**Background, 256 colours:** the number 8, then 768 bytes of palette (red, green, blue), then 64,000 bytes, one for each pixel.

**ANI and MSK:** a header of 22 bytes, then the frames.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not used, except to find a `SET` with a wrong name |
| 4 | 2 | width in bytes |
| 6 | 2 | height |
| 8 | 6 | not known |
| 14 | 2 | number of frames |
| 16 | 6 | not known |

A frame takes width × height bytes. In `ANI` files it holds 4 bits a pixel in the word order of the backgrounds, so it is 2 × width pixels wide. In `MSK` files it holds 1 bit a pixel, 8 × width pixels wide, the leftmost pixel in the highest bit. A bit of 1 is a pixel that is drawn or filled. The clear colour of an `ANI` file isn't in the file. ScummVM has a list by file name.

**SPL:** plain bytes without a header.

**SET:** `SET` and a zero byte, a 16-bit number of frames, then a record of 16 bytes for each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset of the pixels, counted from the end of the records |
| 4 | 2 | width in bytes |
| 6 | 2 | height |
| 8 | 2 | kind |
| 10 | 6 | not known |

Kind 1 is a mask, kind 4 a sprite with 16 colours, both as above. Kind 5 starts with a table of 16 bytes that turns the 4-bit pixels into numbers of the 256-colour palette; its pixels are plain, two in a byte, high half first, not in the word order. All others have 8 planes and any of 256 colours: eight 16-bit words for each 16 pixels, the lowest bit first, the leftmost pixel in the highest bit, so the width in bytes is also the width in pixels.

## Open questions and notes

- The place where the offsets of a `SET` count from is taken from ScummVM's loader and wasn't tried on a file.

## Sources

- <https://wiki.scummvm.org/index.php/Future_Wars>
- <https://wiki.scummvm.org/index.php/Operation_Stealth>
- [`anim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cine/anim.cpp)
- [`anim.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cine/anim.h)
- [`bg.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cine/bg.cpp)
- [`gfx.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cine/gfx.cpp)
