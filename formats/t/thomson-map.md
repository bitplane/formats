---
id: thomson-map
name: "Thomson MAP picture (SAVEP, TO-SNAP, PPM, Graffiti)"
also_known_as: ["SAVEP", "TO-SNAP", "PPM", "TO-PHOTO", "Graffiti"]
kinds: ["raster"]
extensions: ["map", "m16", "m04", "m02", "pho", "dst", "d16", "d04", "d02"]
mime_types: []
platforms: ["Thomson TO", "Thomson MO"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Thomson MAP picture (SAVEP, TO-SNAP, PPM, Graffiti)

The usual picture file of Thomson's home computers. BASIC's command `SAVEP` writes it: a packed piece of the screen. Several programs added a small block with the colours at the end, or kept the colours in a second file.

## How to recognise it

It is a binary file of the computer's disk system: a byte 0, a data length of 2 bytes, the load address 0, and at the end `FF 00 00 00 00`. Byte 5 tells the screen mode: `00`, `40` or `80` (hexadecimal). A TO-SNAP picture has `A5 5A` just before the end mark, a PPM picture has the letters `HL`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Plain MAP | made by `SAVEP`; no colours | [article on Thomson picture files](http://web.archive.org/web/20251005163132/http://collection.thomson.free.fr/code/articles/prehisto_bulletin/page.php?XI=0&XJ=13) |
| TO-SNAP | 40 bytes at the end: screen mode, border and 16 colours | as above |
| PPM | 36 bytes at the end: 16 colours and the screen mode | as above |
| Graffiti | the ending tells the mode: `.map`, `.m16`, `.m04`, `.m02`; the colours are in a text file `.dst`, `.d16`, `.d04`, `.d02` | [retro-image notes](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/docs/research/thomson.md) |
| PHO | bare picture of the digitiser TO-PHOTO | as above and the article |

## What opens it

| Program | What it does |
|---|---|
| [GrafX2](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c) | reads plain MAP, TO-SNAP and PPM; writes MAP with the TO-SNAP block; its pictures are always 200 lines high |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/thomson/map.rs) | library in Rust: MAP with the blocks, Graffiti and PHO |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Les fichiers graphiques Thomson](http://web.archive.org/web/20251005163132/http://collection.thomson.free.fr/code/articles/prehisto_bulletin/page.php?XI=0&XJ=13) (French, archived page): the whole layout, the packing with an unpacker for the 6809, and the two colour blocks
- [retro-image: `thomson.md`](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/docs/research/thomson.md): notes on all kinds, with the points that are not certain
- [GrafX2: `motoformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c) and [`oldies.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/oldies.c): a second reader and the only writer read here

## Samples

None recorded yet.

## Original software

- [Graffiti](http://dcmoto.free.fr/programmes/graffiti/index.html): page on the program for the TO8, sold by Free Game Blot; the year is unknown there

## Related formats

- [Thomson screen pair (files P and C)](../t/thomson-screen-pair.md): the same video memory in two bare files
- [Thomson self-loading screen](../t/thomson-self-loading-screen.md): the same video memory in a file that shows itself

## Technical specification

All numbers are high byte first. The file is one record of the disk system: byte 0, 2 bytes data length, 2 bytes load address (0), the data, then `FF`, two bytes 0 and a start address of 0.

**Data.** Byte 0 is the mode, byte 1 the number of byte columns minus 1, byte 2 the number of rows of 8 lines minus 1. In modes `40` and `80` the columns of both halves of the video memory are counted, so a full screen has 80. Then comes the packed picture, and last a colour block, if there is one. A byte 0 may stand before the block to make the length even.

| Mode | Screen | Pixels |
|---|---|---|
| `00` | 40 columns, 320 × 200 | 8 pixels share two colours |
| `00` | bitmap 4, 320 × 200 | 4 colours |
| `40` | bitmap 16, 160 × 200 | 16 colours |
| `80` | 80 columns, 640 × 200 | 2 colours |

Only the colour block or the ending of the name can tell 40 columns from bitmap 4.

**Packing.** The bytes run down a column from the top to the bottom, then the next column to the right. A run may go on into the next column. A byte n from 1 to 255 with a byte v means n times v. A byte 0 with a byte n means that n bytes follow as they are; `00 00` ends the part. No constant is added to the counts, and nothing refers back to earlier bytes. The unpacker in the article would take a count of 0 as 256.

The video memory has two halves, RAMA and RAMB. In mode `00` all of RAMA is packed first, closed by `00 00`, then all of RAMB, closed the same way. In modes `40` and `80` the columns take turns: one of RAMA, one of RAMB; the end is four bytes 0.

**Pixels.** The top bit is the left pixel.

- 40 columns: a set bit in RAMA takes the foreground. The byte in RAMB has the two colours. On the TO machines the foreground is bits 3 to 6 and the background bits 0 to 2 with bit 7 as its fourth bit; in both numbers the highest bit is stored inverted. On the MO5 and MO6 the high half is the foreground and the low half the background.
- Bitmap 4: a bit of RAMA counts 2, the bit of RAMB counts 1.
- Bitmap 16: the high half of a byte is the left pixel; the byte of RAMA comes left of the byte of RAMB.
- 80 columns: 8 pixels of RAMA, then 8 of RAMB; a set bit is lit.

**Block of TO-SNAP, 40 bytes.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | mode: 0 for 40 columns, 1 for bitmap 4, `40` for bitmap 16, `80` for 80 columns |
| 2 | 2 | border colour, 0 to 15 |
| 4 | 2 | mode of BASIC's `CONSOLE`: 0 for 40 columns, 1 for 80 columns, 2 for bitmap 4, 3 for bitmap 16 |
| 6 | 32 | 16 colours, 2 bytes each |
| 38 | 2 | `A5 5A` |

**Block of PPM, 36 bytes.** 16 colours of 2 bytes, colour 15 first; the `CONSOLE` mode in 2 bytes; `HL`.

A colour has 4 bits each: blue in bits 8 to 11, green in bits 4 to 7, red in bits 0 to 3. If the top bit of the word is set, all bits are inverted.

**Colour file of Graffiti.** Text: two numbers about the size, then 16 lines of six numbers. The first, third and fifth are blue (a multiple of 256), green (a multiple of 16) and red; added up they give the colour above.

## Open questions and notes

- PPM: the article and retro-image say that colour 15 comes first. GrafX2 reads the colours from 0 to 15.
- 40 columns: GrafX2 always reads the colour byte in the way of the TO machines, but writes the way of the MO machines when one of those is chosen. The file has no mark for this.
- PHO: the article speaks of a bitmap 16 picture from black to white. retro-image found bitmap 4 with the greys EEE, AAA, 666 and 222 in the pictures of the disk Teo-Drive no. 3.
- Graffiti: the article says that the first two numbers are height and width; retro-image takes them as width minus 1 and height minus 1.
- GrafX2 brightens the colours with a curve that the user can set.

## Sources

- Date: no source
- [Les fichiers graphiques Thomson](http://web.archive.org/web/20251005163132/http://collection.thomson.free.fr/code/articles/prehisto_bulletin/page.php?XI=0&XJ=13)
- [retro-image: `thomson.md`](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/docs/research/thomson.md)
- [GrafX2: `motoformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c)
- [`oldies.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/oldies.c)
