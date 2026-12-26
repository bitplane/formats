---
id: egagraph
name: "id Software graphics file (EGAGRAPH)"
also_known_as: ["CGAGRAPH", "EGA graphics library", "KDREAMS.EGA"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["ck4", "ck5", "ck6", "c3d", "abs", "apc", "bm1", "ega", "cga"]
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
needs: ["date", "samples", "documentation"]
---

# id Software graphics file (EGAGRAPH)

One big file with all pictures, sprites, map tiles, letters and long texts of a game. id Software made it for its 16-colour DOS games from 1991 on, such as Commander Keen 4 to 6 and Catacomb 3-D. Every piece in it is packed. Two more tables are needed to read it, and these are mostly inside the game's program.

## How to recognise it

There is no signature. The name is `EGAGRAPH` or `CGAGRAPH` with an ending for the game. In Keen Dreams it is `KDREAMS.EGA`.

## Versions and variants

| Games | Places in the table `EGAHEAD` |
|---|---|
| Commander Keen in Keen Dreams, Dangerous Dave 3 and 4 | 4 bytes each |
| Commander Keen 4 to 6, Catacomb 3-D, Catacomb Abyss, Armageddon and Apocalypse, Bio Menace | 3 bytes each |

The CGA versions of the games have the same file with 4-colour pictures.

## What opens it

| Program | What it does |
|---|---|
| WDC (closed, Windows) | shows and changes the graphics of most of these games |
| ModKeen and LModKeen (DOS; Linux and Windows) | take out and put back the graphics of Keen 4 to 6 |

This comes from ModdingWiki's list. The source code of Keen Dreams and Catacomb 3-D, which reads the files, is public under the GNU GPL.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: EGAGraph Format](https://moddingwiki.shikadi.net/wiki/EGAGraph_Format): all kinds of pieces, and how to find the tables in the programs
- [Catacomb 3-D: `ID_CA.C`](https://github.com/CatacombGames/Catacomb3D/blob/aa97f4995dc7dbea3ecc1794a2d4d4354839cad4/ID_CA.C) (loading and unpacking) and [`ID_VW.H`](https://github.com/CatacombGames/Catacomb3D/blob/aa97f4995dc7dbea3ecc1794a2d4d4354839cad4/ID_VW.H) (the tables of sizes). This is the game's own source code
- [Keen Dreams: `id_ca.c`](https://github.com/keendreams/keen/blob/4348b4719be87a0b873f5f4f77b4de82ddf7050c/id_ca.c): the older kind

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are low byte first.

**Three parts:**

| Part | Holds | Where |
|---|---|---|
| `EGAHEAD` | where each piece starts in the big file | in the program, or a file of its own |
| `EGADICT` | the code tree for unpacking, 1,024 bytes | the same |
| `EGAGRAPH` | the packed pieces, one after another | always a file |

`EGAHEAD` has one place for each piece and one more: the size of `EGAGRAPH`. Places are 3 or 4 bytes long. If all bytes are `FF`, there is no such piece. A piece ends where the next one that exists begins.

**Unpacking.** It is Huffman coding with one tree for all pieces. The tree is a table of 255 nodes with two 2-byte numbers each, the first for a 0 bit and the second for a 1 bit. A number below 256 is a finished byte; otherwise 256 plus the number of the next node. Start at node 254 for every byte. Bits are taken from the low end of each byte. The original program turns the numbers into memory addresses first.

Most pieces start with a 4-byte unpacked length. Tiles don't: their length is fixed.

**Order of the pieces.** How many there are of each kind is known only to the program:

| Pieces | Holds |
|---|---|
| 0 | sizes of the pictures: width / 8 and height, 2 bytes each |
| 1 | the same for pictures with a mask |
| 2 | sizes of the sprites, nine 2-byte numbers each: width / 8, height, x and y of the origin, left, top, right and bottom of the part that can be hit, and the number of shifted copies to make |
| 3 and on | fonts, one piece each |
| then | pictures, pictures with a mask, sprites |
| then | all 8x8 tiles in one piece, all 8x8 tiles with a mask in one piece |
| then | 16x16 tiles, 16x16 with a mask, 32x32, 32x32 with a mask, one piece each |
| last | texts, recorded games, other data |

**Pixels.** Each picture has its planes one after another, each plane for the whole picture. Rows are width / 8 bytes, left pixel in the high bit. A set bit in a mask means that the background stays.

**A font** starts with the height of a letter (2 bytes), then for each of 256 letters where its bits start, from the start of the piece (2 bytes each), then 256 widths in pixels (1 byte each). The bits follow at 770: one bit per pixel, each row filled up to whole bytes.

| | EGA | CGA |
|---|---|---|
| Plain | blue, green, red, intensity | 2 bits for a pixel, in one block |
| With mask | the mask, then these four | the mask, then the pixels |
| 8x8 tile | 32 bytes, 40 with a mask | 16 bytes, 32 with a mask |

16x16 tiles take 4 times as much, 32x32 tiles 16 times.

## Open questions and notes

- The wiki gives 128 and 512 bytes as the size of a plane in the larger tiles. In the game's source these are the sizes of all four planes together.
- The opening of Keen 4 to 6 has two one-colour pictures in a form of their own: height, width, a place for each row, then turns of black and white lengths, each 2 bytes, with `FFFF` at the end of a row.
- `VGAGRAPH`, in id Software's Wolfenstein 3-D, was made from the same idea for 256 colours. See [its own page](../v/vgagraph.md).

## Sources

- [Wikipedia: Commander Keen in Keen Dreams](https://en.wikipedia.org/wiki/Commander_Keen_in_Keen_Dreams) and [Catacomb 3-D](https://en.wikipedia.org/wiki/Catacomb_3-D) (years)
- [ModdingWiki: EGAGraph Format](https://moddingwiki.shikadi.net/wiki/EGAGraph_Format)
- [Catacomb 3-D: `ID_CA.C`](https://github.com/CatacombGames/Catacomb3D/blob/aa97f4995dc7dbea3ecc1794a2d4d4354839cad4/ID_CA.C)
- [`ID_VW.H`](https://github.com/CatacombGames/Catacomb3D/blob/aa97f4995dc7dbea3ecc1794a2d4d4354839cad4/ID_VW.H)
- [Keen Dreams: `id_ca.c`](https://github.com/keendreams/keen/blob/4348b4719be87a0b873f5f4f77b4de82ddf7050c/id_ca.c)
