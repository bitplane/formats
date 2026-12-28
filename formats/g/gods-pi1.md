---
id: gods-pi1
name: "Gods pictures (packed PI1)"
also_known_as: ["Gods sprite sheets", "Gods tile sheets", "PBITS", "PXTRA", "PLEVEL"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pi1", "dat"]
mime_types: []
platforms: ["DOS"]
developers: ["The Bitmap Brothers"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date"]
---

# Gods pictures (packed PI1)

The graphics of the DOS version of Gods (1992), a platform game by The Bitmap Brothers. They are pictures of 320 × 200 pixels from the Atari ST's DEGAS paint program, each packed with the PKWARE Data Compression Library. Some are full screens, others are sheets of figures or of pieces for the levels.

## How to recognise it

There is no signature. Unpacked with PKWARE's method, a picture is 32,034 bytes long and starts with two zero bytes. An ordinary [DEGAS file](../d/degas-image.md) has no packing around it.

## Versions and variants

| Files | Content | Palette in the file |
|---|---|---|
| `PONE`, `PSTBACK`, `PBACKSCR`, `PSTATUS`, `PSTAT3`, `PSHOP`, `PPAYOFF` | full screens | right |
| sheets of figures, each with a `.DAT` file of the same name | many figures; the `.DAT` says where each one is | right |
| `PBITS` and `PXTRA` with level and part, such as `PBITS1A` | pieces of the levels, 32 × 16 pixels each | wrong: use that of the matching `PLEVEL` picture |

`PXTRA` exists only for parts 1B, 2A, 3A and 4B.

## What opens it

| Program | What it does |
|---|---|
| [re-gods](https://github.com/VorticonCmdr/re-gods) (a remake for the browser, made with the help of AI: its commits name Claude as co-author) | shows the pictures and saves them as PNG |

After PKWARE's packing is taken off, any program that opens [DEGAS](../d/degas-image.md) pictures should do.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Gods Image Format](https://moddingwiki.shikadi.net/wiki/Gods_Image_Format), [Sprite Format](https://moddingwiki.shikadi.net/wiki/Gods_Sprite_Format) and [Tileset Format](https://moddingwiki.shikadi.net/wiki/Gods_Tileset_Format), written by the maker of re-gods
- Source: re-gods' [`pi1.js`](https://github.com/VorticonCmdr/re-gods/blob/35c57b7da19308afad62f01796f38e869e7c2810/src/formats/pi1.js) (pictures) and [`atlas.js`](https://github.com/VorticonCmdr/re-gods/blob/35c57b7da19308afad62f01796f38e869e7c2810/src/formats/atlas.js) (`.DAT` files)

## Samples

- 15 `.PI1` and 13 `.DAT` files in the folder `Gods` of `Gods_1991.zip`, a [copy of the game](https://archive.org/details/msdos_Gods_1991)

## Original software

Gods by The Bitmap Brothers, published by Renegade.
- [The game](https://archive.org/details/msdos_Gods_1991) and an [image of its floppy disk](https://archive.org/details/000060-Gods)

None of them was opened for this page.

## Related formats

- [DEGAS image](../d/degas-image.md): the same picture without the packing
- [Magic Pockets graphics](../m/magic-pockets-graphics.md): another game by The Bitmap Brothers, with another layout

## Technical specification

**Picture, unpacked.** Numbers are big-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0: the Atari ST's screen with 16 colours |
| 2 | 32 | 16 colours, 2 bytes each: 3 bits each of red, green and blue, as hex 0RGB |
| 34 | 32,000 | pixels: 200 rows of 160 bytes |

Each group of 16 pixels has four 2-byte words, one for each bit of the colour number. The first word has the lowest bits, and the top bit of a word is the leftmost pixel.

**`.DAT` file, unpacked.** It is packed in the same way. The first 2 bytes are the number of figures; 10 bytes follow for each, as five 2-byte numbers:

| Offset | Meaning |
|---|---|
| 0 | width − 1 |
| 2 | height − 1 |
| 4 | 0; the game doesn't read it |
| 6 | x in the sheet |
| 8 | y in the sheet |

Colour 0 is clear.

**Pieces of the levels.** A sheet has 12 rows of 10 pieces, numbered from 0 along the rows; the 8 lowest lines are empty. Pieces from 120 on are the first ones of the `PXTRA` picture with the same number and letter. Take the palette from the `PLEVEL` picture with the same number and the letter B, and set colour 0 to hex 000 and colour 1 to hex 247. How many pieces each level has is inside the game's program: 110 (level 1A), 126 (1B), 133 (2A), 118 (2B), 124 (3A), 110 (3B), 118 (4A) and 123 (4B).

## Open questions and notes

- The ModdingWiki pages and re-gods come from the same person, so there is no independent check of the `.DAT` files and the palettes of the pieces. The pictures themselves are ordinary DEGAS.
- The Atari ST and Amiga versions of the game weren't looked into.
- The date is that of the DOS version.

## Sources

- Date: <https://en.wikipedia.org/wiki/Gods_(video_game)>
- [ModdingWiki: Gods Image Format](https://moddingwiki.shikadi.net/wiki/Gods_Image_Format)
- [Sprite Format](https://moddingwiki.shikadi.net/wiki/Gods_Sprite_Format)
- [Tileset Format](https://moddingwiki.shikadi.net/wiki/Gods_Tileset_Format)
- [`pi1.js`](https://github.com/VorticonCmdr/re-gods/blob/35c57b7da19308afad62f01796f38e869e7c2810/src/formats/pi1.js)
- [`atlas.js`](https://github.com/VorticonCmdr/re-gods/blob/35c57b7da19308afad62f01796f38e869e7c2810/src/formats/atlas.js)
