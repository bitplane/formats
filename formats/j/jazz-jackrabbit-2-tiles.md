---
id: jazz-jackrabbit-2-tiles
name: "Jazz Jackrabbit 2 tile set (.j2t)"
also_known_as: ["J2T"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["j2t"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Epic MegaGames"]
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
needs: ["date", "samples"]
---

# Jazz Jackrabbit 2 tile set (.j2t)

The tiles that a level of Jazz Jackrabbit 2 (1998) is built from. A file has a palette and up to 1,024 tiles of 32x32 pixels, or 4,096 in later versions, with a mask of the solid parts for each tile. Players make tile sets of their own with the level editor that comes with the game.

## How to recognise it

The file starts with 180 bytes of text, the copyright notice. At offset 180 are the letters `TILE` and the bytes DE AD BE AF.

## Versions and variants

| Version at offset 220 | Program | Room for tiles |
|---|---|---|
| 200 hex | Jazz Jackrabbit 2 up to 1.23 | 1,024 |
| 201 hex | version 1.24, The Secret Files | 4,096 |
| 300 hex | JJ2+, an extension by players | 4,096; a tile can have 32 bits for each pixel |

## What opens it

| Program | What it does |
|---|---|
| [Jazz² Resurrection](https://github.com/deathkiller/jazz2-native) (a new engine for the game) | loads all three versions |
| [OpenJazz](https://github.com/AlisterT/openjazz) | loads the tiles; its source has no case for the version of JJ2+ |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Jazz2Online: J2T File Format](https://www.jazz2online.com/wiki/J2T_File_Format): the header and the four data blocks
- Source: Jazz² Resurrection's [`JJ2Tileset.cpp`](https://github.com/deathkiller/jazz2-native/blob/38149ab8fd0ed1409358bf8a6ab93d046bdbbc5b/Sources/Jazz2/Compatibility/JJ2Tileset.cpp); OpenJazz's [`jj2levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj2/level/jj2levelload.cpp)

## Samples

None recorded yet.

## Original software

Jazz Jackrabbit 2 by Epic MegaGames, 1998, for Windows and later for the Macintosh.

## Related formats

- [Jazz Jackrabbit 2 sprites (.j2a)](../j/jazz-jackrabbit-2-sprites.md) and [Jazz Jackrabbit 2 picture](../j/jazz-jackrabbit-2-picture.md): other graphics of the game
- [Jazz Jackrabbit tiles](../j/jazz-jackrabbit-tiles.md): the tiles of the first game, a different format

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 180 | copyright notice |
| 180 | 4 | `TILE` |
| 184 | 4 | DE AD BE AF |
| 188 | 32 | title |
| 220 | 2 | version |
| 222 | 4 | size of the file |
| 226 | 4 | checksum. Jazz² Resurrection's source says that no common kind of CRC-32 over the whole file gives this value |
| 230 | 32 | for each of the four blocks: packed size (4 bytes) and unpacked size (4 bytes) |
| 262 | | the four blocks, each packed with zlib |

**Block 1, the tables.** *N* is the room for tiles, 1,024 or 4,096.

| Size | Meaning |
|---|---|
| 1,024 | palette: 256 colours of red, green, blue and one more byte |
| 4 | number of tiles, a multiple of 10 |
| *N* | 1 if the whole tile is opaque. In JJ2+ 2 if it has half-clear pixels |
| *N* | zeros, meaning not known |
| 4 × *N* | place of each tile's pixels in block 2. In JJ2+ the top bit says that the tile has 32 bits for each pixel |
| 4 × *N* | zeros, meaning not known |
| 4 × *N* | place of each tile's clear mask in block 3 |
| 4 × *N* | zeros, meaning not known |
| 4 × *N* | place of each tile's solid mask in block 4 |
| 4 × *N* | the same for the mirrored tile |

Tiles that look the same share one place.

**Block 2, pixels:** 1,024 bytes for a tile, row by row, or 4,096 bytes with red, green, blue and alpha.

**Block 3, clear mask:** 128 bytes for a tile, one bit for each pixel, the lowest bit first. A pixel whose bit is 0 is clear.

**Block 4, solid mask:** 128 bytes for a tile in the same order. The game uses it for walls and floors.

## Open questions and notes

None recorded yet.

## Sources

- [Jazz2Online: J2T File Format](https://www.jazz2online.com/wiki/J2T_File_Format)
- [`JJ2Tileset.cpp`](https://github.com/deathkiller/jazz2-native/blob/38149ab8fd0ed1409358bf8a6ab93d046bdbbc5b/Sources/Jazz2/Compatibility/JJ2Tileset.cpp)
- [`jj2levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj2/level/jj2levelload.cpp)
