---
id: z-vision-tgz
name: "Z-Vision TGZ picture"
also_known_as: ["Zork Nemesis TGA", "Zork: Grand Inquisitor TGZ"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["tga", "tgz"]
mime_types: []
platforms: ["Windows", "DOS", "Classic Mac OS"]
developers: ["Activision"]
first_released: "<=1996"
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

# Z-Vision TGZ picture

The backgrounds of Zork Nemesis and Zork: Grand Inquisitor, two adventure games by Activision with views one can turn around in. The files have the ending `.tga`. Some are real [TGA files](../t/tga.md), and the others are this format, a packed picture with 15-bit colours.

## How to recognise it

The file starts with `TGZ` and a 0 byte. A real TGA has no such letters. It has nothing to do with the packed archives of Unix that also end in `.tgz`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the pictures while the games run |
| [Zorkmid](https://github.com/ducalex/Zorkmid) | an open rebuild of the engine; its tool `untga` turns the pictures into real TGA files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Zorkmid: [`main.cpp` of untga](https://github.com/ducalex/Zorkmid/blob/060d3fa91ab7e4ac8165c7ac582d8e7a09768fa4/utils/untga/main.cpp)
- ScummVM: [`render_manager.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/zvision/graphics/render_manager.cpp) and [`lzss_read_stream.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/zvision/file/lzss_read_stream.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TGA](../t/tga.md): the other kind of picture in these games

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TGZ`, 0 |
| 4 | 4 | unpacked size |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | | packed pixels |

A pixel is 2 bytes with 5 bits each for red, green and blue. The top row comes first.

The packing is LZSS with a window of 4,096 bytes that starts to fill at `FEE` (hexadecimal). A byte holds 8 flags, low bit first. 1 stands for a plain byte. 0 stands for 2 bytes: the first and the high 4 bits of the second are a place in the window, and the low 4 bits of the second plus 3 are the length.

Pictures that go all the way around are stored turned: each row in the file is a column of the picture. The file does not say so. The game knows it from the scene.

## Open questions and notes

- ScummVM fills the window with `20` at the start, Zorkmid with 0. It matters only if a picture copies from a part that was not written yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Zork_Nemesis> (March 1996)
- [`main.cpp` of untga](https://github.com/ducalex/Zorkmid/blob/060d3fa91ab7e4ac8165c7ac582d8e7a09768fa4/utils/untga/main.cpp)
- [`render_manager.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/zvision/graphics/render_manager.cpp)
- [`lzss_read_stream.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/zvision/file/lzss_read_stream.cpp)
