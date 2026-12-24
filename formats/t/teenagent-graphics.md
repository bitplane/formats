---
id: teenagent-graphics
name: "Teenagent graphics"
also_known_as: ["Teen Agent graphics", "Metropolis RES"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["res"]
mime_types: []
platforms: ["DOS"]
developers: ["Metropolis Software House"]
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
needs: ["date", "samples", "documentation"]
---

# Teenagent graphics

The pictures of Teenagent, an adventure game by the Polish studio Metropolis Software House. They are in packs with the ending `.res`, each for one purpose: backgrounds, things that cover them, animations, items and fonts. The pixels are not packed.

## How to recognise it

A pack has no signature. It starts with a 4-byte number of members and a 4-byte offset for each, and one more offset, the length of the file.

## Versions and variants

| Pack | What it holds |
|---|---|
| `OFF.RES` | 42 backgrounds of rooms |
| `ON.RES` | what covers them |
| `ONS.RES` | sprites that lie on the background |
| `LAN_000.RES`, `LAN_500.RES` | animations |
| `VARIA.RES` | the hero, the panel, items, a palette, two fonts and more |
| `UNLOGIC.RES` | a logo |
| `ADVERT.RES` | advertising screens of the shareware version |

The table is from the notes linked below. They were made from the version for DOS.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the pictures while the game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`surface.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/surface.cpp), [`surface_list.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/surface_list.cpp), [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/animation.cpp), [`pack.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/pack.cpp) and [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/font.cpp)
- [Notes on the twelve containers](https://github.com/vs-sr-dev/pc-teenagent-doc/blob/9e0b3f436bf52253ad24915af1b438206b9ee508/docs/05-twelve-containers.md) of the game. The commits of this repository are marked as written with an AI tool ("Co-Authored-By: Claude"), so take them as a weak second source

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are little-endian.

**Pack:** number of members (4 bytes), then offsets of 4 bytes, one more than there are members. A member ends where the next one starts. Members are counted from 1 and can be empty.

**Background:** 320 × 200 pixels of one byte, then a palette of 256 × 3 bytes with 6 bits each. That makes 64,768 bytes.

**Sprite:** width and height, 2 bytes each, then the place on the screen as y × 320 + x in 2 bytes, then the pixels, one byte each. `FF` is clear.

**List of sprites** (`ON.RES`): a byte with their number, a 2-byte offset for each, then the sprites.

**Animation** (`LAN_…`):

1. 2 bytes: length of the list that follows, counting these two
2. the order of the frames, 3 bytes for each step: the number of the frame, counted from 1, then its place as y × 320 + x in 2 bytes. A place of 0 keeps the one before.
3. a byte with the number of frames
4. 2 bytes for each frame. ScummVM skips them and calls them sizes. The notes linked above call them offsets, counted from the byte with the number of frames, so that the first is the number of frames × 2 + 1.
5. the frames: sprites without the 2 bytes for the place

**Animation of an item:** a byte with the number of steps, two bytes for each step, of which the second is the number of a frame, counted from 1 (ScummVM takes 0 as 1 too), then the frames as sprites. The meaning of the first byte of a step is not known.

**Hero** (in `VARIA.RES`): a byte with the number of frames, 2-byte offsets, then the frames.

**Font:** 97 offsets of 2 bytes, for the characters `20` to `80`. A character is a byte for the height, a byte for the width, then a byte for each pixel: 0 is clear, 1 shadow, 2 the colour of the text.

## Open questions and notes

- The version for the Amiga was not looked into.

## Sources

- Date: <https://en.wikipedia.org/wiki/Teenagent> (February 1995; the ScummVM wiki says 1994)
- [`surface.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/surface.cpp)
- [`surface_list.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/surface_list.cpp)
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/animation.cpp)
- [`pack.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/pack.cpp)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/teenagent/font.cpp)
- [Notes on the twelve containers](https://github.com/vs-sr-dev/pc-teenagent-doc/blob/9e0b3f436bf52253ad24915af1b438206b9ee508/docs/05-twelve-containers.md)
