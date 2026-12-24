---
id: dark-seed-graphics
name: "Dark Seed pictures (PIC, NSP, IMG)"
also_known_as: ["Dark Seed PIC", "Dark Seed NSP", "Dark Seed IMG"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pic", "nsp", "img", "pal"]
mime_types: []
platforms: ["DOS"]
developers: ["Cyberdreams"]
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
needs: ["samples", "specification"]
---

# Dark Seed pictures (PIC, NSP, IMG)

The files of the DOS version of Dark Seed (Cyberdreams, 1992), an adventure game with art by H. R. Giger that runs in 640 × 350 pixels and 16 colours. `PIC` holds rooms and other pictures, `NSP` the frames of sprites, `PAL` a palette. The opening program, by another programmer, has its own pictures, `IMG`.

## How to recognise it

No file has a mark. A `PIC` starts with width and height as big-endian numbers. An `NSP` starts with 96 pairs of bytes, most of them 1 and 1. A `PAL` has 48 or 768 bytes, none above 63.

## Versions and variants

The versions for Amiga, Macintosh and other machines use other formats, compared on the page by Gribbet below.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the DOS version from its original files; reads `PIC`, `NSP`, `OBT` and `PAL` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dark Seed platform comparison](https://gribbet.neocities.org/darkseed/platforms/index.html): a study of the files in all versions of the game, with the DOS formats and the changes between versions
- ScummVM: [`pic.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/darkseed/pic.cpp), [`nsp.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/darkseed/nsp.cpp) and [`pal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/darkseed/pal.cpp)

## Samples

None recorded yet.

## Original software

Dark Seed (Cyberdreams, 1992, DOS; also Windows 3.1, Macintosh, Amiga, CD32 and PlayStation).

## Related formats

None known.

## Technical specification

**PIC.** Two 16-bit numbers, big-endian: width and height. Then 4-bit values, two in a byte, that form runs:

| First value | Meaning |
|---|---|
| 0 to 7 | value + 1 pixels follow, 4 bits each |
| 8 to 15 | the next value is repeated 17 − value times, so 2 to 9 times |

Runs go on over the end of a row. ScummVM takes the high half of each byte first. The platform comparison says that the low half comes first. ScummVM draws the game with its reading.

**NSP.** 96 pairs of bytes, width and height. Then the 96 pictures, 4 bits a pixel, high half first, not packed. A row has an even number of pixels, so an odd width is followed by one unused pixel. An empty picture is 1 × 1 and takes one byte, 0xFF.

**OBT.** Goes with the `NSP` of the same name and holds 20 animations: a byte for the number of steps, then 20 steps of 8 bytes. A step has 3 bytes for the movement in x (one for the direction, two for the distance), 3 bytes for y in the same way, a byte for the picture and one for the time. Four files are shorter.

**PAL.** Red, green and blue, one byte each with values from 0 to 63. 16 colours in the game; a few files with 256 aren't used.

**IMG.** Only partly described: a 16-bit size of the unpacked data, little-endian, then data packed in runs of bytes. After unpacking, height and bytes a row (16 bits each) and a byte for the mode come first. The rules of the packing and the order of the pixels aren't given.

## Open questions and notes

- The description of `IMG` and of its animations, `ANM`, isn't finished in the source.

## Sources

- <https://wiki.scummvm.org/index.php/Dark_Seed>
- [Dark Seed platform comparison](https://gribbet.neocities.org/darkseed/platforms/index.html)
- [`pic.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/darkseed/pic.cpp)
- [`nsp.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/darkseed/nsp.cpp)
- [`pal.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/darkseed/pal.cpp)
