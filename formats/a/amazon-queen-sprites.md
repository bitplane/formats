---
id: amazon-queen-sprites
name: "Flight of the Amazon Queen sprites (BBK, ACT, SAM)"
also_known_as: ["BBK", "ACT", "SAM", "bob bank"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["bbk", "act", "sam"]
mime_types: []
platforms: ["DOS", "Amiga"]
developers: ["Interactive Binary Illusions"]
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

# Flight of the Amazon Queen sprites (BBK, ACT, SAM)

Sets of sprites from the adventure game Flight of the Amazon Queen (1995). The three endings stand for one format: `BBK` for moving parts of the rooms, `ACT` for people, and `SAM` for special scenes. The backgrounds are ordinary [PCX](../p/pcx.md) files on DOS and [ILBM](../i/ilbm.md) files on the Amiga.

## How to recognise it

There is no mark. On DOS the first number is the count of the pictures, and going through them by their sizes must end at the end of the file.

## Versions and variants

The DOS and the Amiga version differ. The Amiga files have big-endian numbers, bit planes and a simple packing.

## What opens it

| Program | What it does |
|---|---|
| [FOTAQ Sprite Viewer](https://github.com/nummacway/FOTAQ-Sprite-Viewer) (Windows, open source) | shows the DOS files and saves them as GIF |
| [resq](https://github.com/BLooperZ/resq) (Python) | takes the DOS files apart and builds them again |
| [ScummVM](https://www.scummvm.org/) | plays both versions from their original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FOTAQ Sprite Viewer: readme](https://github.com/nummacway/FOTAQ-Sprite-Viewer/blob/4cf9b82923a736bf7ebebbcbb9da356919ea9c00/README.md): the DOS format, the use of the three endings and which palettes fit
- ScummVM: [`bankman.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/queen/bankman.cpp), with the Amiga version
- resq: [`bobbank.py`](https://github.com/BLooperZ/resq/blob/9105f134957102abb7a4d6b0ecabd5ac847d1761/bobbank.py), the DOS version

## Samples

None recorded yet.

## Original software

Flight of the Amazon Queen, DOS and Amiga, 1995. ScummVM offers it for free on its [games page](https://www.scummvm.org/games/).

## Related formats

None known.

## Technical specification

**DOS,** all numbers 16 bits, little-endian. A count, then for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | x of the hot spot |
| 6 | 2 | y of the hot spot |
| 8 | width × height | pixels, one byte each, by rows; 0 is clear |

The palette isn't in the file. It is that of the background, a PCX file with 256 colours. The readme warns that some sprites fit only one of them.

**Amiga,** all numbers 16 bits, big-endian. Four bytes that ScummVM doesn't use, the count, then for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in units of 16 pixels |
| 2 | 2 | height |
| 4 | 2 | number of bit planes |
| 6 | 2 | x of the hot spot |
| 8 | 2 | y of the hot spot |
| 10 | 2 | size of the data |
| 12 | size | packed data |

Unpacking: a zero byte is followed by the number of zero bytes to write. All others are copied. The result is one whole plane after the other, the lowest bit first, the leftmost pixel in the highest bit.

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.scummvm.org/index.php/Flight_of_the_Amazon_Queen>
- [FOTAQ Sprite Viewer: readme](https://github.com/nummacway/FOTAQ-Sprite-Viewer/blob/4cf9b82923a736bf7ebebbcbb9da356919ea9c00/README.md)
- [`bankman.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/queen/bankman.cpp)
- [`bobbank.py`](https://github.com/BLooperZ/resq/blob/9105f134957102abb7a4d6b0ecabd5ac847d1761/bobbank.py)
