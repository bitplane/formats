---
id: hopkins-fbi-graphics
name: "Hopkins FBI graphics"
also_known_as: ["SPR", "ANM", "PE2"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["spr", "anm", "seq", "pe2", "res", "cat"]
mime_types: []
platforms: ["BeOS", "Linux", "OS/2", "Windows"]
developers: ["MP Entertainment"]
first_released: "<=1998"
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

# Hopkins FBI graphics

Sprites, letters, animations and backgrounds of Hopkins FBI (1998) by MP Entertainment. The sprites and animations have layouts of their own; the backgrounds are ordinary PCX pictures.

## How to recognise it

A sprite file has 3 bytes in front, and the first tells the kind: `N` (78) for plain pixels, anything else for sprites with a run table. In an animation each frame after the first starts with `IMAGE=`.

## Versions and variants

| Ending | What it holds |
|---|---|
| `.spr` | sprites and letters |
| `.anm` | an animation of the whole screen |
| `.seq` | the same, with fewer codes |
| `.pcx`, `.pe2` | [PCX](../p/pcx.md) pictures, 640 × 480 or wider, loose or in an archive |
| `.cat` with `.res` | list and data of an archive |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hopkins/graphics.cpp) draws sprites and unpacks the changes between frames, [`objects.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hopkins/objects.cpp) has the sprite headers, [`anim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hopkins/anim.cpp) the animations, [`files.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hopkins/files.cpp) the archives

## Samples

None recorded yet.

## Original software

Hopkins FBI (1998) for BeOS, Linux, OS/2 and Windows.

## Related formats

None known.

## Technical specification

All numbers are little-endian. Pixels are places in a palette of 256 colours.

### Sprite (`.spr`)

3 bytes, the first of which is the kind, then the frames. There is no count: each frame gives the size of its data, and the next one starts 16 bytes and that size later.

| Offset in frame | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the data |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | x offset, signed |
| 10 | 2 | y offset, signed |
| 12 | 2 | with a run table: its size |
| 14 | 2 | not explained |
| 16 | | data |

In some sprites the reader also takes the numbers at 12 and 14 as a second pair of offsets.

**Plain:** width × height bytes; 0 is clear.

**With a run table:** the table comes first, then the pixels of all runs one after another. Each item is a byte and a 16-bit number n:

| Byte | Meaning |
|---|---|
| 254 | the next n pixels are drawn |
| 253 | end of the line; n isn't used |
| other | n clear pixels |

**Letters:** a plain sprite file such as `FONTE3.SPR`, with one frame for each character, starting with the space (32). Pixel 252 takes the colour of the text.

### Animation (`.anm`, `.seq`)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `MPANIM` |
| 6 | 768 | 256 colours: red, green, blue |
| 774 | 32 | rest of the palette block, not used |
| 806 | 4 | `NORM` |
| 810 | 4 | size of the first frame |
| 814 | 14 | skipped |
| 828 | | first frame, 640 × 480 plain pixels |

Then each frame has a header of 16 bytes: `IMAGE=` at 0 and the 32-bit size of the data at 8. The data changes the frame before it:

| Byte | Meaning |
|---|---|
| 0–210 | one pixel of this colour |
| 211 | a run: a byte for the length, a byte for the colour |
| 212–221 | a run of 1–10 pixels; the next byte is the colour |
| 222–250 | skip 1–29 pixels |
| 252 | end of the frame |
| 253 | skip; the length is the next byte |
| 254 | skip; the length is the next 16-bit number |
| 251, 255 | skip; the length is the next 32-bit number |

In a `.seq` file there are no runs: every byte below 252 is a pixel of that colour. 252 to 255 are as above, and the byte after a skip is always a pixel.

### Archive (`.cat` and `.res`)

The `.cat` file is a list with 23 bytes for each file; it ends at the name `FINIS`.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 15 | name |
| 15 | 4 | place in the `.res` file |
| 19 | 4 | size |

## Open questions and notes

- One search found no other tool that reads these files. The two words `MPANIM` and `NORM` are from MultimediaWiki, whose [description of the animations](https://wiki.multimedia.cx/index.php?title=MP_Entertainment_animation) agrees with the rest. ScummVM passes over them.

## Sources

- <https://wiki.scummvm.org/index.php/Hopkins_FBI>
- <https://en.wikipedia.org/wiki/Hopkins_FBI>
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hopkins/graphics.cpp)
- [`objects.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hopkins/objects.cpp)
- [`anim.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hopkins/anim.cpp)
- [`files.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hopkins/files.cpp)
