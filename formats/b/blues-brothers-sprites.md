---
id: blues-brothers-sprites
name: "The Blues Brothers graphics"
also_known_as: ["SQV", "The Blues Brothers sprite"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["sqv", "sqz", "ck1", "ck2", "lbm"]
mime_types: []
platforms: ["DOS", "Amiga"]
developers: ["Titus Interactive"]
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

# The Blues Brothers graphics

The pictures of The Blues Brothers, a platform game by Titus from 1991. The figures and the tiles in front of the player are in `.SQV` files. They have 16 colours and are packed. The other tiles and the full screens are [ILBM](../i/ilbm.md) pictures, most of them packed too.

## How to recognise it

No signature. A packed file starts with the size of the unpacked data, the high 2 bytes before the low 2 bytes. After unpacking, an `.SQV` file starts with the number of pictures, and then has the height and width of the first.

## Versions and variants

| File | Content |
|---|---|
| `.SQV` | figures of different sizes |
| `AVT*.SQV` | tiles of 16 × 16 for the foreground, in the same layout |
| `.CK1`, `.CK2` | a sheet of tiles: a packed ILBM picture of 320 × 200 |
| `.SQZ` | a full screen: a packed ILBM picture. `CGA.SQZ` and `VGA.SQZ` are programs |
| `.LBM` | an ILBM picture |

The Amiga version has the same figures with big-endian numbers. There the players have three planes, 8 colours.

## What opens it

| Program | What it does |
|---|---|
| [blues](https://github.com/cyxx/blues) | the game rebuilt for today's systems; draws all of them from the original files |

ModdingWiki links a small converter from `.SQV` to PNG, Sqv2Png.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: The Blues Brothers Sprite Format](https://moddingwiki.shikadi.net/wiki/The_Blues_Brothers_Sprite_Format)
- blues: [`unpack.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/bb/unpack.c), [`resource.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/bb/resource.c), [`decode.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/bb/decode.c) and [`screen.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/bb/screen.c)

## Samples

None recorded yet.

## Original software

The Blues Brothers, for DOS, the Amiga, the Atari ST and the Commodore 64.

## Related formats

- [Titus SQZ picture](../t/titus-sqz-picture.md): the packed pictures of other games by Titus

## Technical specification

**Unpacking.** The numbers of the header are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | high half of the unpacked size |
| 2 | 2 | low half of the unpacked size |
| 4 | 2 | size of the tree in bytes |
| 6 | | the tree, then the data |

The tree has 2-byte words. If the highest bit of a word is set, the low byte is a finished byte. If not, the word is the position in the tree, in bytes, of a pair of words: the first for a 0 bit, the second for a 1 bit. The data is read in 2-byte big-endian words, from the highest bit.

**Pictures.** After unpacking, a 2-byte count comes first. Then for each picture:

| Size | Meaning |
|---|---|
| 2 | height |
| 2 | width, a multiple of 8 |
| width × height / 2 | the pixels |

The pixels are four whole planes. In the DOS files the first plane is the highest bit of the colour, in the Amiga files the lowest. The highest bit of a byte is the left pixel. Colour 0 is clear. The palette isn't in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: The Blues Brothers](https://en.wikipedia.org/wiki/The_Blues_Brothers_%28video_game%29)
- [ModdingWiki: The Blues Brothers Sprite Format](https://moddingwiki.shikadi.net/wiki/The_Blues_Brothers_Sprite_Format)
- [`unpack.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/bb/unpack.c)
- [`resource.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/bb/resource.c)
- [`decode.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/bb/decode.c)
- [`screen.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/bb/screen.c)
