---
id: little-big-adventure-fla
name: "Little Big Adventure film (FLA)"
also_known_as: ["Adeline FLA"]
kinds: ["animation"]
extensions: ["fla"]
mime_types: []
platforms: ["DOS"]
developers: ["Adeline Software International"]
first_released: "<=1994"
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

# Little Big Adventure film (FLA)

Films of Little Big Adventure (1994) by Adeline Software: 320 × 200 pixels, 256 colours. The layout is close to Autodesk's FLI, with marks added that start and stop sounds. The game's own source has names for both formats side by side. The sounds are in an archive of their own.

## How to recognise it

The first five bytes are `V1.3` and a 0 byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the films in the game |
| LBA Screen Viewer | closed tool, listed on the [LBA File Information](https://lbafileinfo.kaziq.net/index.php/LBA1:FLA_movie) site |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The game's original source, published by its makers: [`FLA.H`](https://github.com/2point21/lba1-classic/blob/f73f457317f0b75975e6009f2d0bd89c18c9e3ce/SOURCES/FLA.H) and [`PLAYFLA.C`](https://github.com/2point21/lba1-classic/blob/f73f457317f0b75975e6009f2d0bd89c18c9e3ce/SOURCES/PLAYFLA.C)
- ScummVM: [`movies.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/twine/movies.cpp)

## Samples

None recorded yet.

## Original software

Little Big Adventure (1994), on CD-ROM. The diskette version has GIF pictures in place of the films.

## Related formats

- [Little Big Adventure graphics](../l/little-big-adventure-graphics.md): sprites and other pictures of the game

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | `V1.3` and a 0 byte |
| 5 | 1 | padding |
| 6 | 4 | number of frames |
| 10 | 1 | frames per second |
| 11 | 1 | padding |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 2 | number of sounds, n |
| 18 | 2 | place of the first frame |
| 20 | 4 × n | for each sound its number and a loop value, 16 bits each |

**Frame:** a 16-bit count of blocks and a 32-bit size, then the blocks. Each block has a 16-bit type and a 16-bit size, then its data:

| Type | Data |
|---|---|
| 1 | palette: 16-bit number of colours, 16-bit first colour, then red, green, blue for each |
| 2 | 16-bit command to the game, such as fading out |
| 3 | start a sound |
| 4 | change the balance of a sound |
| 5 | stop a sound |
| 6 | difference to the frame before |
| 7 | black frame |
| 8 | whole frame, packed |
| 9, 16 | plain pixels |

**Type 8:** for each row one byte with the number of runs. A run starts with a signed byte n: below 0, −n different pixels follow; otherwise one byte follows and is repeated n times.

**Type 6:** a 16-bit number of rows to skip from the top and a 16-bit number of rows in the block. Each row has one byte with the number of runs. A run is one byte of pixels to skip, then a signed byte n: above 0, n different pixels follow; otherwise one byte follows and is repeated −n times.

## Open questions and notes

- The sign of n has opposite meanings in types 6 and 8, as in FLI.
- ScummVM copies types 9 and 16 as a block of 80 × 200 bytes. No second reader for them was found.

## Sources

- <https://en.wikipedia.org/wiki/Little_Big_Adventure>
- <https://lbafileinfo.kaziq.net/index.php/LBA1:GIF_image>
- [`FLA.H`](https://github.com/2point21/lba1-classic/blob/f73f457317f0b75975e6009f2d0bd89c18c9e3ce/SOURCES/FLA.H)
- [`PLAYFLA.C`](https://github.com/2point21/lba1-classic/blob/f73f457317f0b75975e6009f2d0bd89c18c9e3ce/SOURCES/PLAYFLA.C)
- [`movies.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/twine/movies.cpp)
