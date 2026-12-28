---
id: gabriel-knight-3-bitmap
name: "Gabriel Knight 3 bitmap"
also_known_as: ["61nM", "Gabriel Knight 3 lightmap (MUL)"]
kinds: ["texture"]
extensions: ["bmp", "mul"]
mime_types: []
platforms: ["Windows"]
developers: ["Sierra Studios"]
first_released: "1999"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Gabriel_Knight_3:_Blood_of_the_Sacred,_Blood_of_the_Damned) names the game's year"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Gabriel Knight 3 bitmap

The pictures of the adventure Gabriel Knight 3: Blood of the Sacred, Blood of the Damned. They have the ending `.bmp` but most aren't Windows bitmaps: they have a short head of their own and 16-bit pixels.

## How to recognise it

The file begins with the letters `61nM`. A file with the light on the walls (`.mul`) begins with `TLUM`. Files in the same archives that begin with `BM` are ordinary Windows bitmaps.

## Versions and variants

- Single picture (`61nM`)
- Lightmaps (`TLUM`): a count and then that many pictures

## What opens it

| Program | What it does |
|---|---|
| [gengine](https://github.com/kromenak/gengine/blob/cb71f5e21a7e3bced91b841f906ead6f9c6bad81/Source/Engine/Rendering/Texture.cpp) | an open engine for the game; reads pictures and lightmaps |
| [GK3-extractor](https://github.com/shff/GK3-extractor/blob/b8459a55a804ff975e32360fbf791b08c0d52a77/gk3.c) | takes pictures and lightmaps out of the archives |
| [NihAV game tool](https://nihav.org/game_tool.html) | takes the files out of the archives, and turns the pictures into PPM files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- gengine, [`Texture.cpp`](https://github.com/kromenak/gengine/blob/cb71f5e21a7e3bced91b841f906ead6f9c6bad81/Source/Engine/Rendering/Texture.cpp) and [`BSPLightmap.cpp`](https://github.com/kromenak/gengine/blob/cb71f5e21a7e3bced91b841f906ead6f9c6bad81/Source/Engine/Rendering/BSPLightmap.cpp): readers
- shff, [`gk3.c`](https://github.com/shff/GK3-extractor/blob/b8459a55a804ff975e32360fbf791b08c0d52a77/gk3.c): a reader
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/archives/gk3.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Gabriel Knight 3](https://archive.org/details/gabkni3): 1999, images of the three discs, with the archives `Data/ambient.brn`, `common.brn`, `core.brn` and others
- [Gabriel Knight 3, another copy](https://archive.org/details/gk-31): images of the three discs

The pictures are not visible in the file lists; they are inside the `.brn` archives.

None of them was opened for this page.

## Related formats

- [BMP](../b/bmp.md): the other pictures of the game

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `61nM` |
| 4 | 2 | height |
| 6 | 2 | width |
| 8 | | pixels |

A pixel has 2 bytes: 5 bits red (the highest ones), 6 bits green, 5 bits blue. The rows go from the top down. A row with an odd width has one more pixel at its end, so that it fills a multiple of 4 bytes.

**Lightmaps** (`.mul`): `TLUM`, the number of pictures (4), and the pictures one after the other, each with its own head. gengine says that there is one for each surface of the room's 3D model.

**Archive** (`.brn`, "Barn"):

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `GK3!Barn` |
| 8 | 8 | two versions, the lower part (2) before the upper one (2); both 1.0 |
| 16 | 4 | size of the file |
| 20 | 4 | offset of the directory |

The directory is a count (4) and records of 28 bytes: `riDD` for a list of files or `ataD` for the data, version (4), 8 bytes, size (4), offset of its head (4) and offset of its content (4).

The head of a list has the name of another archive (32), or zeros if the files are in this one; a mark (4), a description (40), 4 bytes and the number of files (4). Each file has size (4), offset from the start of the data (4), checksum (4), type (1), packing (1), length of the name (1), the name and a 0. The packing is 0 or 3 for none, 1 for zlib and 2 for LZO. Packed content has its full size (4) and its packed size (4) in front.

## Open questions and notes

- The readers treat odd widths differently. gengine and the NihAV game tool add one pixel to an odd row. GK3-extractor reads width + (width mod 4) pixels for each row, but then steps by an even width when it writes the picture. For a picture on its own that makes no difference except at the end of the file.
- Still to find: a file with an odd width, to settle the padding of the rows
- Still to find: whether the game itself wants an even width

## Sources

- [gengine, `Texture.cpp`](https://github.com/kromenak/gengine/blob/cb71f5e21a7e3bced91b841f906ead6f9c6bad81/Source/Engine/Rendering/Texture.cpp)
- [gengine, `BSPLightmap.cpp`](https://github.com/kromenak/gengine/blob/cb71f5e21a7e3bced91b841f906ead6f9c6bad81/Source/Engine/Rendering/BSPLightmap.cpp)
- [GK3-extractor, `gk3.c`](https://github.com/shff/GK3-extractor/blob/b8459a55a804ff975e32360fbf791b08c0d52a77/gk3.c)
- [NihAV game tool](https://nihav.org/game_tool.html)
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [Gabriel Knight 3, Wikipedia](https://en.wikipedia.org/wiki/Gabriel_Knight_3:_Blood_of_the_Sacred,_Blood_of_the_Damned)
