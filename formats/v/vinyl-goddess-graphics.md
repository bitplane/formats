---
id: vinyl-goddess-graphics
name: "Vinyl Goddess From Mars graphics"
also_known_as: ["VGFM Screen", "VGFM Graphics", "VGFM Tileset"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["scr"]
mime_types: []
platforms: ["DOS"]
developers: ["Six Pound Sledge Studios"]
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
needs: ["date", "samples"]
---

# Vinyl Goddess From Mars graphics

The pictures of Vinyl Goddess From Mars, a DOS platform game from 1995. There are four layouts: full screens, pictures for the panels, plain tiles, and packed tiles that can have clear parts. All have 256 colours.

## How to recognise it

No signature. A screen is 64,000 bytes long. A picture for a panel starts with the size of the rest of the file. The two kinds of tiles start with a 2-byte count.

## Versions and variants

| Kind | Content |
|---|---|
| screen, `.scr` | 320 × 200 |
| graphics | one picture of any size |
| raw tileset | pictures of any size, not packed |
| tileset | tiles of 16 × 16 made from groups of four pixels |

## What opens it

| Program | What it does |
|---|---|
| [Camoto (libgamegraphics)](https://github.com/Malvineous/libgamegraphics) | reads and writes the screens and the packed tiles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [Screen](https://moddingwiki.shikadi.net/wiki/VGFM_Screen_Format), [Graphics](https://moddingwiki.shikadi.net/wiki/VGFM_Graphics_Format), [Raw Tileset](https://moddingwiki.shikadi.net/wiki/VGFM_Raw_Tileset_Format) and [Tileset](https://moddingwiki.shikadi.net/wiki/VGFM_Tileset_Format), by Malvineous
- Camoto: [`img-scr-vinyl.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/img-scr-vinyl.cpp) and [`tls-vinyl.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-vinyl.cpp), by the same person

## Samples

None recorded yet.

## Original software

Vinyl Goddess From Mars, published by Union Logic Software Publishing. RGB Classic Games has a [page about it](https://www.classicdosgames.com/game/Vinyl_Goddess_From_Mars.html).

## Related formats

None known.

## Technical specification

Numbers are little-endian and have 2 bytes.

**Screen.** Four parts of 16,000 bytes. The first has the pixels whose x leaves 0 when divided by 4, the second those with 1, and so on. Each part goes row by row, 80 bytes for each. The palette is in a `.pal` file with the same name.

**Graphics.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the rest of the file, without this field |
| 2 | 2 | a quarter of the width |
| 4 | 2 | height |
| 6 | | the pixels, in four parts as in a screen |

**Raw tileset.** The count, then for each picture its number of bytes, its width and its height, and the pixels row by row.

**Tileset.** The count, then for each tile the size of its codes and the codes. After the tiles comes a table: its size, and then groups of four pixels.

| Size | A tile has |
|---|---|
| 128 | 64 codes of two bytes |
| 192 | 64 codes of two bytes, each with a mask byte before it |

A code is the number of a group in the table. Four codes make a row of 16 pixels. In the mask byte the lowest bit is for the left pixel, and 1 means that the pixel is drawn.

## Open questions and notes

- One search found no description by anyone else.

## Sources

- Date: [RGB Classic Games](https://www.classicdosgames.com/game/Vinyl_Goddess_From_Mars.html)
- [Screen](https://moddingwiki.shikadi.net/wiki/VGFM_Screen_Format)
- [Graphics](https://moddingwiki.shikadi.net/wiki/VGFM_Graphics_Format)
- [Raw Tileset](https://moddingwiki.shikadi.net/wiki/VGFM_Raw_Tileset_Format)
- [Tileset](https://moddingwiki.shikadi.net/wiki/VGFM_Tileset_Format)
- [`img-scr-vinyl.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/img-scr-vinyl.cpp)
- [`tls-vinyl.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-vinyl.cpp)
