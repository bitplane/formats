---
id: dangerous-dave-2-graphics
name: "Dangerous Dave 2 graphics (.DD2)"
also_known_as: ["Dave 2 intro", "Dave 2 tileset", "EGATILES.DD2", "INTRO.DD2"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dd2"]
mime_types: []
platforms: ["DOS"]
developers: ["id Software"]
first_released: "<=1991"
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

# Dangerous Dave 2 graphics (.DD2)

The 16-colour graphics of the game Dangerous Dave in the Haunted Mansion, also known as Dangerous Dave 2: full-screen pictures, a logo, the pieces of the maps and the moving figures. The files share an ending but have four layouts and three kinds of packing.

## How to recognise it

- Full-screen pictures and figures start with `HUFF`. Unpacked, a full-screen picture starts with `PIC` and a zero byte.
- `EGATILES.DD2` and `INTRO.DD2` have no signature and are known by name. The size of `EGATILES.DD2` is a multiple of 128.

## Versions and variants

| File | Holds | Packing |
|---|---|---|
| `TITLE1.DD2`, `TITLE2.DD2`, `STARPIC.DD2`, `PROGPIC.DD2` | a picture of 320x200 | Huffman; `TITLE2` of one version of the game has runs of bytes |
| `INTRO.DD2` | a logo of 256x64 | runs of bytes |
| `EGATILES.DD2` | 858 tiles of 16x16 | none |
| `S_DAVE.DD2`, `S_CHUNK1.DD2`, `S_CHUNK2.DD2`, `S_FRANK.DD2`, `S_MASTER.DD2` | figures with masks, 199 in all | Huffman |

The levels are in `LEVEL01.DD2` to `LEVEL08.DD2`, which hold no pictures. The game Shadow Knights has tiles in the same layout.

## What opens it

| Program | What it does |
|---|---|
| [dave2](https://github.com/ogamespec/dave2) | a rebuild of the game that shows all of them |
| [dangerous-dave-re](https://github.com/gmegidish/dangerous-dave-re) | scripts that unpack the files and show pictures, tiles and figures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dave2, `dd2.c`](https://github.com/ogamespec/dave2/blob/a7fce883ad31b017da7f001668fdcf90cfd5d345/src/dd2.c): all packings, tiles, pictures and figures, after the program code of the game. [`star.c`](https://github.com/ogamespec/dave2/blob/a7fce883ad31b017da7f001668fdcf90cfd5d345/src/star.c) has the logo
- [dangerous-dave-re, `README.md`](https://github.com/gmegidish/dangerous-dave-re/blob/7d659e288ae34cbd4805732827ed92eae6a7e99c/README.md): the story of how the files were worked out, with the pictures, tiles and figures
- ModdingWiki: [Dave 2 Intro format](https://moddingwiki.shikadi.net/wiki/Dave_2_Intro_format), [Dave 2 Tileset format](https://moddingwiki.shikadi.net/wiki/Dave_2_Tileset_format) and [Id Software RLEW compression](https://moddingwiki.shikadi.net/wiki/Id_Software_RLEW_compression)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Dangerous Dave in Copyright Infringement graphics (EGAPICS.DD2)](../d/dangerous-dave-egapics.md): the older test game
- [id Software graphics file (EGAGRAPH)](../e/egagraph.md): id Software's later files

## Technical specification

Numbers are little-endian. All files use four bit planes in the order blue, green, red, intensity, with the left pixel in the high bit. The four bits choose a standard EGA colour.

### Packing

**Huffman.** `HUFF`, the unpacked size in 4 bytes, a tree of 1,020 bytes and the packed bits. The tree has 255 nodes with two 2-byte numbers each, one for a 0 bit and one for a 1 bit. A number below 256 is a finished byte. A larger one is 256 more than the number of the next node. Each byte starts at node 254. The bits come in 2-byte numbers, lowest bit first.

**Runs of bytes.** The unpacked size in 4 bytes, then the data. The byte FE hex starts a run: a count and a value follow. All other bytes stand for themselves.

### Full-screen pictures

Unpacked, they are `PIC` and a zero byte, the bytes in a row (40) and the height (200) in 2 bytes each, then the four planes one after another, 32,000 bytes in all.

### `INTRO.DD2`

Unpacked, it is 8,192 bytes: the whole blue plane (64 rows of 32 bytes), then green, red and intensity. Dark blue (colour 1) means clear, so the picture needs no mask.

### `EGATILES.DD2`

No header. Each tile is 128 bytes: its own four planes of 16 rows x 2 bytes, one after another.

### Figures

Unpacked, a file has the size of one plane in 2 bytes, then five planes: the four colours and a mask, in which 0 means solid. In each plane all figures of the file follow one another, each with its rows from the top. Their sizes are not in the file but in a table in the program. It has four records of 32 bytes for each figure, one for each shifted copy. In the first of them are the width divided by 8 (2 bytes) and the height (2 bytes), and at offset 8 a name of 10 letters. From these sizes comes the place of each figure in its file; the file holds each figure once.

## Open questions and notes

- The ModdingWiki calls the file with the tiles `TILES.DD2` and speaks of about 150 tiles. The other two sources have `EGATILES.DD2`, and dave2 counts 858 tiles.
- The ModdingWiki says that `INTRO.DD2` is packed with runs of 2-byte numbers, but not which marker it has. In dave2 it has the runs of bytes described above.
- For the start of a full-screen picture, dangerous-dave-re gives 320 and 200, where dave2 has 40 and 200 and shows the bytes of one file.

## Sources

- [Wikipedia: Dangerous Dave in the Haunted Mansion](https://en.wikipedia.org/wiki/Dangerous_Dave_in_the_Haunted_Mansion) (year)
- [dave2, `dd2.c`](https://github.com/ogamespec/dave2/blob/a7fce883ad31b017da7f001668fdcf90cfd5d345/src/dd2.c)
- [dave2, `star.c`](https://github.com/ogamespec/dave2/blob/a7fce883ad31b017da7f001668fdcf90cfd5d345/src/star.c)
- [dangerous-dave-re, `README.md`](https://github.com/gmegidish/dangerous-dave-re/blob/7d659e288ae34cbd4805732827ed92eae6a7e99c/README.md)
- [Dave 2 Intro format](https://moddingwiki.shikadi.net/wiki/Dave_2_Intro_format)
- [Dave 2 Tileset format](https://moddingwiki.shikadi.net/wiki/Dave_2_Tileset_format)
- [Id Software RLEW compression](https://moddingwiki.shikadi.net/wiki/Id_Software_RLEW_compression)
