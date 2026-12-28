---
id: sims-2-txtr
name: "The Sims 2 texture (TXTR)"
also_known_as: ["TXTR", "cImageData", "LIFO"]
kinds: ["texture"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Maxis", "Electronic Arts"]
first_released: "2004"
date_basis: "sourced: the game came out on 14 September 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["extension", "samples"]
---

# The Sims 2 texture (TXTR)

The textures of the game The Sims 2: floors, walls, clothes, furniture and pictures of its screens. They are not files of their own but entries of type `TXTR` in the `.package` files of the game. One entry holds a picture in several sizes. The largest sizes often stand in entries of their own, called `LIFO`.

## How to recognise it

- In the list of the `.package` file: type `0x1C4A276C` for TXTR and `0xED534136` for LIFO
- Taken out of it: most begin with the bytes `01 00 FF FF`. Further on stands the word `cImageData`, or `cLevelInfo` in a LIFO

## Versions and variants

| Version of the block | Where | Difference |
|---|---|---|
| 9 | nearly all textures of the game | the sizes stand smallest first, each with its length |
| 7 | 68 small pictures in `objects.package` | the sizes stand without their own length |

The counts are from the notes of plumb.

## What opens it

| Program | What it does |
|---|---|
| [SimPE](https://github.com/frankwilco/SimPE/tree/2c6bdad29ffc0d9c080d84304fae53703f7ae719) | an editor for the files of the game, for Windows; with its source, GPL-2.0 |
| [Sims2Tools](https://github.com/whoward69/Sims2Tools/blob/b290496b0ad58ba99bf1e547cad70f23ba7924f3/DbpfLibrary/SceneGraph/TXTR/Txtr.cs) | a set of programs for the game, with a reader and writer for TXTR |
| [plumb](https://github.com/paavohuhtala/plumb/tree/5c9f2425adb7496393d84b2b8f20726e96b5dde5) | reads the files of the game, GPL-3.0 |

This comes from the tools' own source or documentation. No files have been opened to test it.

## Documentation

- [TXTR and LIFO](https://github.com/paavohuhtala/plumb/blob/5c9f2425adb7496393d84b2b8f20726e96b5dde5/docs/formats/txtr.md), notes of plumb, 2026: the most complete description, checked by its author with 31,875 textures of the Ultimate Collection
- SimsWiki: [TXTR](https://db.modthesims.info/wiki.php?title=TXTR) and [RCOL](https://db.modthesims.info/wiki.php?title=RCOL), the wrapping around it, 2012

## Samples

None recorded by themselves. The textures are inside the `.package` files of the game; see below.

## Original software

The game:

- [The Sims 2](https://archive.org/details/sims-2_202502), September 2004, an image of the disc for Windows
- [The Sims 2 Double Deluxe](https://archive.org/details/TheSims2DoubleSDeluxeUS), 2008, an image of the disc for Windows
- [Body Shop demo disc](https://archive.org/details/sims-2-bodyshop), August 2004: a trial of the maker's program for clothes and faces
- [Demo disc of 2005](https://archive.org/details/Sims2-Showcase), in Spanish, with the Body Shop

Older versions of the editor SimPE, which is not by the maker: [0.14 to 0.60](https://archive.org/details/sim-pe-setup), 2005 to 2007, and [0.73.44](https://archive.org/details/simpe07344qa).

None of them was opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): uses the same packed pixels (DXT)
- [The Sims sprite](../t/the-sims-sprite.md): pictures of the first game
- [ATC and AVP animations (SimCity 4)](../s/simcity-4-atc.md): another game of the maker with entries in one large file

## Technical specification

From the notes of plumb and the wiki. Numbers have the low byte first.

The wrapping (RCOL): the mark `01 00 FF FF`, which may be missing; the number of links to other entries, and the links; the number of blocks and the type of each. Then each block follows with the length of its name, the name, its type and its version.

The block `cImageData`:

| Size | Meaning |
|---|---|
| varies | name of the texture, in a small block `cSGResource` |
| 4 | width of the largest size |
| 4 | height |
| 4 | pixel format |
| 4 | number of sizes |
| 4 | weight, a floating-point number: how long the texture keeps its fine sizes when memory is short |
| 4 | number of pictures: 1, or 6 for a cube |
| 4 | always 0 |
| varies | file name, always empty; only from version 7 on |

For each picture in version 9: the number of sizes, then the sizes, smallest first. Each begins with one byte. 0 means that a 4-byte length and the pixels follow; 1 means that the name of a LIFO follows. After the sizes come a colour (4 bytes) and a strength for bumps (4 bytes, floating point).

In version 7 one length stands for all sizes together, and the pixels follow without a break. Plumb says largest first; the wiki says smallest first.

| Format | Pixels |
|---|---|
| 1 | 32 bits: blue, green, red, alpha |
| 2 | 24 bits: blue, green, red |
| 3 | 8 bits, alpha only |
| 4 | DXT1 |
| 5 | DXT3 |
| 6 | 8 bits, grey |
| 7 | 16 bits, grey |
| 8 | DXT5 |
| 9 | 24 bits, directions of a surface (normal map) |

Plumb found no file with 7 or 9.

The block `cLevelInfo` of a LIFO has a name, width, height, bytes in a row, length and the pixels. It does not say the pixel format: that stands only in the TXTR that names it.

## Open questions and notes

- The order of the sizes in version 7 is told in two ways, see above.
- SimPE reads the file name at the end of the head only in version 9, not in 7.
- When the entry is saved as a file of its own, the ending depends on the tool. None was looked up.

## Sources

- Date: [The Sims 2](https://archive.org/details/sims-2_202502), 14 September 2004
- [TXTR and LIFO](https://github.com/paavohuhtala/plumb/blob/5c9f2425adb7496393d84b2b8f20726e96b5dde5/docs/formats/txtr.md)
- [TXTR](https://db.modthesims.info/wiki.php?title=TXTR)
- [RCOL](https://db.modthesims.info/wiki.php?title=RCOL)
- [SimPE, cImageData.cs](https://github.com/frankwilco/SimPE/blob/2c6bdad29ffc0d9c080d84304fae53703f7ae719/fullsimpe/SimPe%20RCOL/cImageData.cs)
