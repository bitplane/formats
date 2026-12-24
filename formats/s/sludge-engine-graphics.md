---
id: sludge-engine-graphics
name: "SLUDGE engine graphics"
also_known_as: ["Scripting Language for Unhindered Development of a Gaming Environment", "DUC sprite bank", "SLX picture", "ZBU z-buffer"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["duc", "slx", "zbu"]
mime_types: []
platforms: ["Windows", "Macintosh", "Linux"]
developers: ["Hungry Software"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# SLUDGE engine graphics

The picture files of SLUDGE, a system for making adventure games by Hungry Software. It was made open source later. A sprite bank (`.duc`) holds all pictures of one figure or one font. An `.slx` file is a packed background, and a `.zbu` file says which parts of a background are in front of the figures. Games can also use plain TGA and PNG files.

## How to recognise it

| File | Start |
|---|---|
| `.duc` | a 2-byte number of sprites, or `00 00` and a version byte from 1 to 3. There is no signature |
| `.slx` | width and height, 2 bytes each, high byte first. There is no signature |
| `.zbu` | the letters `Szb` |

The manual says the ending `.duc` comes from "Ducks", an older game of Hungry Software that used the same kind of file.

## Versions and variants

| Sprite bank | Pixels |
|---|---|
| no version | up to 256 colours, plain |
| version 1 | not used: the sprites are read as in the oldest kind, but both readers refuse the file |
| version 2 | up to 256 colours, packed |
| version 3 | a PNG picture for each sprite |

## What opens it

| Program | What it does |
|---|---|
| [OpenSLUDGE](https://github.com/opensludge/opensludge) | the system itself, with an editor for sprite banks and a program that makes z-buffers |
| [ScummVM](https://www.scummvm.org/) | plays games made with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenSLUDGE, seen as it was in January 2023: [`sprites.cpp`](https://github.com/opensludge/opensludge/blob/a247b3669d41b3c2de0d06b88fc3e21ad4898a47/source/Engine/sprites.cpp) in the engine and [`sprites.cpp`](https://github.com/opensludge/opensludge/blob/a247b3669d41b3c2de0d06b88fc3e21ad4898a47/source/DevKit/GraphicalTools/sprites.cpp) in the tools. The manual has a page about [the kinds of file](https://github.com/opensludge/opensludge/blob/a247b3669d41b3c2de0d06b88fc3e21ad4898a47/doc/SLUDGEDevKitHelp/File_Formats_Used_by_SLUDGE.html)
- ScummVM: [`sprites.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sludge/sprites.cpp), [`hsi.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sludge/hsi.cpp) and [`zbuffer.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sludge/zbuffer.cpp)

## Samples

- [`alien.duc`](https://github.com/opensludge/opensludge/blob/a247b3669d41b3c2de0d06b88fc3e21ad4898a47/doc/ExampleProjects/VerbCoin/ego/alien.duc) and [`mouse.duc`](https://github.com/opensludge/opensludge/blob/a247b3669d41b3c2de0d06b88fc3e21ad4898a47/doc/ExampleProjects/VerbCoin/iface/mouse.duc) in an example project of OpenSLUDGE

## Original software

- [OpenSLUDGE](https://github.com/opensludge/opensludge), the open source release

## Related formats

None known.

## Technical specification

Numbers of two bytes are big-endian, except where noted.

### Sprite bank (DUC)

The file starts with the number of sprites in 2 bytes. If that is 0, a version byte follows and then the real number in 2 bytes. Versions 1 and 2 go on with a byte for the number of colours; the first colour then has the number 1.

- **No version:** for each sprite a byte each for width, height, and x and y of its fixed point, then one byte for each pixel. After the last sprite come a byte for the number of colours and one for the number of the first colour.
- **Version 2:** for each sprite width and height, then x and y of the fixed point as signed little-endian numbers, 2 bytes each, then packed pixels. A byte that is not higher than the number of colours is one pixel. A higher one, less the number of colours and less 1, is the colour of a run, and the next byte plus 1 is its length.
- **Version 3:** for each sprite x and y of the fixed point, little-endian, then a PNG file without its first 8 bytes.

In the versions with a palette it comes last: red, green and blue, one byte each. Colour 0 is clear.

### Packed background (SLX)

Width and height in 2 bytes each, then the pixels, 2 bytes each: 5 bits red, 6 green, 5 blue. If the lowest bit of green (value 32) is set, it is cleared and a byte follows; that byte plus 1 is how often the pixel is repeated.

### Z-buffer (ZBU)

`Szb`, then a version byte. Version 0 is always 640 × 480. Version 1 goes on with width and height, 2 bytes each. Then come a byte for the number of layers, at most 16, and 2 bytes for each layer, a y position that decides whether a figure is in front of it or behind. The pixels are runs: the low 4 bits of a byte are the layer, the high 4 bits the length less 1. If they are 15, two bytes follow, and the length is that number plus 16.

## Open questions and notes

- OpenSLUDGE's commits since then carry marks of help by an AI tool ("Co-Authored-By: Claude"), 42 of the last 300 when this was looked at. This page links to the source from before.

## Sources

- Date: <https://wiki.scummvm.org/index.php/Out_of_Order> (a game of 2003 made with it)
- [`sprites.cpp`](https://github.com/opensludge/opensludge/blob/a247b3669d41b3c2de0d06b88fc3e21ad4898a47/source/Engine/sprites.cpp)
- [`sprites.cpp`](https://github.com/opensludge/opensludge/blob/a247b3669d41b3c2de0d06b88fc3e21ad4898a47/source/DevKit/GraphicalTools/sprites.cpp)
- [the kinds of file](https://github.com/opensludge/opensludge/blob/a247b3669d41b3c2de0d06b88fc3e21ad4898a47/doc/SLUDGEDevKitHelp/File_Formats_Used_by_SLUDGE.html)
- [`sprites.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sludge/sprites.cpp)
- [`hsi.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sludge/hsi.cpp)
- [`zbuffer.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sludge/zbuffer.cpp)
