---
id: dangerous-dave-egapics
name: "EGAPICS and CGAPICS graphics (Catacomb II, Dangerous Dave)"
also_known_as: ["PC-Arcade graphic file", "DDiCI graphics", "EGAPICS.DD2", "CGAPICS.CA2"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dd2", "ca2"]
mime_types: []
platforms: ["DOS"]
developers: ["id Software"]
first_released: "<=1990"
date_basis: "sourced limit: the year of Dangerous Dave in Copyright Infringement"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# EGAPICS and CGAPICS graphics (Catacomb II, Dangerous Dave)

One file with the menu font, map tiles, plain pictures and sprites of a game, in 4 or 16 colours. It was used by Catacomb II (also sold as The Catacomb) and by Dangerous Dave in Copyright Infringement, the unfinished test game that led to Commander Keen. The source code of Catacomb II calls it a "PC-Arcade graphic file".

## How to recognise it

There is no signature. The files are called `CGAPICS` or `EGAPICS`, with the ending `.CA2` for Catacomb II and `.DD2` for Dangerous Dave. The first two bytes are normally 0, the next two are 3 or more, and the numbers in the header can be checked against the size of the file.

## Versions and variants

- `CGAPICS`: 4 colours, 2 bits per pixel
- `EGAPICS`: 16 colours, in four planes one after another
- The code of Catacomb II also has a part for 256 colours with one byte per pixel. No file of this kind is known from the sources read

## What opens it

| Program | What it does |
|---|---|
| [Catacomb II](https://github.com/CatacombGames/TheCatacomb) (C and assembler, source code published) | the game; loads and draws both kinds |
| [rddici](https://github.com/FrenkelS/rddici) (C and assembler, open source) | rebuilt source code of Dangerous Dave in Copyright Infringement; loads both kinds |

No program that saves the pictures as ordinary images was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Catacomb II, [`CPANEL.C`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/CPANEL.C): the header and how it is used; [`PCRLIB.H`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/PCRLIB.H): the entries of the two tables; [`PCRLIB_A.ASM`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/PCRLIB_A.ASM): drawing
- rddici, [`CPANEL.C`](https://github.com/FrenkelS/rddici/blob/c77d11a894e7b78c05af57802fcf242be55cb525/CPANEL.C) and [`DAVE2ASM.ASM`](https://github.com/FrenkelS/rddici/blob/c77d11a894e7b78c05af57802fcf242be55cb525/DAVE2ASM.ASM): the same for Dangerous Dave
- [ModdingWiki: DDiCI Graphics format](https://moddingwiki.shikadi.net/wiki/DDiCI_Graphics_format): a description of `EGAPICS.DD2`, with a small mistake in the header, see the notes

## Samples

- `EGAPICS.DD2` (73,232 bytes, 20 September 1990) in `ddici.zip`, [Dangerous Dave in Copyright Infringement](https://archive.org/details/DangerousDaveInCopyrightInfringement)

## Original software

- [Dangerous Dave in Copyright Infringement](https://archive.org/details/DangerousDaveInCopyrightInfringement) (1990)

It was not opened for this page.

## Related formats

- [Catacomb tiles (CGACHARS, EGACHARS)](../c/catacomb-chars.md): the tiles of Catacomb, in a file without a header
- [id Software graphics file (EGAGRAPH)](../e/egagraph.md): how id Software stored its 16-colour graphics one step later
- [Dangerous Dave 2 graphics (.DD2)](../d/dangerous-dave-2-graphics.md): the files of the next Dave game

## Technical specification

Numbers have two bytes, low byte first. The header has 48 bytes. Its first ten entries are pointers as DOS programs use them: an offset (2 bytes), then a paragraph (2 bytes). The place is paragraph × 16 + offset.

| Offset | Points to |
|---|---|
| 0 | letters, 8 × 8 pixels |
| 4 | tiles, 16 × 16 pixels |
| 8 | plain pictures |
| 12 | sprites |
| 16 | table of plain pictures |
| 20 | table of sprites |
| 24 | plane 0, blue |
| 28 | plane 1, green |
| 32 | plane 2, red |
| 36 | plane 3, intensity |

Then come the numbers of letters (at 40), tiles (42), plain pictures (44) and sprites (46). The game uses the offset only for the two tables and takes the other places from the paragraph alone.

In a 4-colour file all places count from the start of the file. In a 16-colour file the pointers to letters, tiles, pictures and sprites only say where these lie **within a plane**. The letters are at the start of each plane; for the others, take the place, subtract the place of the letters and add the start of the plane.

**Table of plain pictures**, 16 bytes for each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in bytes |
| 2 | 2 | height |
| 4 | 4 | place, in bytes from the start of the plain pictures; the game uses the lower 2 bytes |
| 8 | 8 | name |

**Table of sprites**, 32 bytes for each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in bytes |
| 2 | 2 | height |
| 4 | 4 | place of the picture, from the start of the sprites |
| 8 | 4 | place of the mask, counted in the same way |
| 12 | 8 | the box used for hits: left, top, right, bottom |
| 20 | 12 | name |

**Pixels.** Rows go from top to bottom without gaps, and the left pixel is in the highest bits. In a 16-colour file a byte holds one bit of 8 pixels, and the four bits of a pixel choose a standard EGA colour. In a 4-colour file a byte holds 4 pixels, so a letter takes 16 bytes and a tile 64.

**Masks.** The game first combines the mask with the screen by AND, then the picture by OR. So a 1 in the mask keeps the background. The mask has the same size as the picture. In a 16-colour file each plane has a copy of it.

Dangerous Dave stores a sprite several times, each copy shifted a little to the right, so that it can move smoothly. ModdingWiki gives four copies, 2 pixels apart, for `EGAPICS.DD2`.

## Open questions and notes

- ModdingWiki calls the first two bytes unused and reads each following pointer two bytes late, as one number of 4 bytes. That gives the same places as long as all offsets are 0. It also explains why its last pointer seems to have only 2 bytes.
- ModdingWiki says that the places in the tables are divided by 16 as well. The code of the game uses them as bytes, and so does the wiki's own rule that the mask starts width × height bytes after the picture.

## Sources

- [Wikipedia: Dangerous Dave](https://en.wikipedia.org/wiki/Dangerous_Dave) (year)
- [`CATACOMB.C`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/CATACOMB.C)
- [`CPANEL.C`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/CPANEL.C)
- [`PCRLIB.H`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/PCRLIB.H)
- [`PCRLIB_A.ASM`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/PCRLIB_A.ASM)
- [`CPANEL.C`](https://github.com/FrenkelS/rddici/blob/c77d11a894e7b78c05af57802fcf242be55cb525/CPANEL.C)
- [`DAVE2ASM.ASM`](https://github.com/FrenkelS/rddici/blob/c77d11a894e7b78c05af57802fcf242be55cb525/DAVE2ASM.ASM)
- [ModdingWiki: DDiCI Graphics format](https://moddingwiki.shikadi.net/wiki/DDiCI_Graphics_format)
