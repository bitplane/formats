---
id: titus-sqz-picture
name: "Titus SQZ picture"
also_known_as: ["SQZ", "Titus splash picture"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["sqz"]
mime_types: []
platforms: ["DOS"]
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

# Titus SQZ picture

Packed files of the DOS games by the French maker Titus: Les Aventures de Moktar, its other version Titus the Fox, and Prehistorik 2. A file holds a full screen, the figures or a font. Nothing in it says which. The program knows it from the name.

## How to recognise it

No signature. The second byte is 10 hexadecimal in files packed with LZW, and 0 in the others. The low half of the first byte and the 2 bytes at offset 2 give the unpacked size. This is 64,768 for a screen with 256 colours, and 32,000 for one with 16 colours.

## Versions and variants

| Files | Content after unpacking |
|---|---|
| `MENU`, `TITRE`, `TITUS` | 320 × 200 with 256 colours |
| `MENUEGA`, `TITREEGA`, `LEVELA` | 320 × 200 with 16 colours |
| `FONTS` | letters |
| `SPREXP` in Titus the Fox, `SPRITES` in Moktar | the figures |
| `LEVEL` with a number or letter | a level, with 256 tiles of 16 × 16 |

## What opens it

| Program | What it does |
|---|---|
| [OpenTitus](https://github.com/stople/OpenTitus) | Titus the Fox and Moktar rebuilt for today's systems; draws all of them |
| [blues](https://github.com/cyxx/blues) | has a rebuilt Prehistorik 2 |
| [Mr. Crowbar](https://github.com/moralrecordings/mrcrowbar) | a Python library that reads the files of Titus the Fox |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Titus the Fox technical documents](http://ttf.mine.nu/techdocs.htm), by Jesses: the packing, the pictures, and the sizes of the figures
- OpenTitus: [`sqz.c`](https://github.com/stople/OpenTitus/blob/6540e8f2867f99aff54ad1a710ae6379ecb9c590/src/sqz.c), [`viewimage.c`](https://github.com/stople/OpenTitus/blob/6540e8f2867f99aff54ad1a710ae6379ecb9c590/src/viewimage.c) and [`sprites.c`](https://github.com/stople/OpenTitus/blob/6540e8f2867f99aff54ad1a710ae6379ecb9c590/src/sprites.c)
- blues, for Prehistorik 2: [`unpack.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/p2/unpack.c), [`screen.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/p2/screen.c)
- Mr. Crowbar: [`titus.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/titus.py); it names the first document as its source

## Samples

None recorded yet.

## Original software

Les Aventures de Moktar, Titus the Fox and Prehistorik 2, by Titus.

## Related formats

- [The Blues Brothers graphics](../b/blues-brothers-sprites.md): another game by Titus, with a simpler packing

## Technical specification

**Header.** Four bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | low 4 bits: the highest part of the unpacked size |
| 1 | 1 | 10 hexadecimal is LZW, 0 is a Huffman tree with runs |
| 2 | 2 | the low part of the unpacked size, little-endian |

**LZW.** Codes of 9 bits at first and 12 at most, from the highest bit of each byte. 256 clears the table and 257 ends the data, so the first new entry is 258. The codes grow by a bit as soon as the table has 512, 1,024 and 2,048 entries. With 4,096 entries it stays as it is until it is cleared. After a clear the codes have 9 bits again, and the first code makes no entry.

**Huffman.** At offset 4 is the size of the tree in 2 bytes, and at 6 the tree, in 2-byte little-endian words. If the highest bit is set, the rest is a finished value. If not, the word is the position, in bytes, of the word for a 0 bit, and the word for a 1 bit stands after it. Then the data follows, from the highest bit. The values mean:

| Value | Meaning |
|---|---|
| 0 to 255 | this byte |
| 256 | the last byte is repeated; the next value is the count |
| 257 | the same, with a 2-byte count in the next two values, high byte first |
| 256 + n, n above 1 | the last byte is repeated n times |

**Pictures with 256 colours.** The palette comes first, 256 colours of three bytes, 0 to 63. Then 320 × 200 bytes, row by row.

**Pictures with 16 colours.** Four whole planes of 8,000 bytes, the lowest bit of the colour first. There is no palette: most use the standard EGA colours, `LEVELA` greys.

**Figures.** Four whole planes for each, one figure after the other. The sizes are only in the program; the first document lists them. Colour 0 is clear.

**Levels.** A map 256 tiles wide, and after it the tiles, 128 bytes each in four planes. Each level has its 16 colours in the program.

## Open questions and notes

- In one program of the game, `CDRUN.COM`, the LZW codes 256 and 257 have changed places.
- Prehistorik 2 also has files packed with the general packer DIET. The packing of [The Blues Brothers](../b/blues-brothers-sprites.md) occurs there too.

## Sources

- Date: [Wikipedia: Titus the Fox](https://en.wikipedia.org/wiki/Titus_the_Fox)
- [Titus the Fox technical documents](http://ttf.mine.nu/techdocs.htm)
- [`sqz.c`](https://github.com/stople/OpenTitus/blob/6540e8f2867f99aff54ad1a710ae6379ecb9c590/src/sqz.c)
- [`viewimage.c`](https://github.com/stople/OpenTitus/blob/6540e8f2867f99aff54ad1a710ae6379ecb9c590/src/viewimage.c)
- [`sprites.c`](https://github.com/stople/OpenTitus/blob/6540e8f2867f99aff54ad1a710ae6379ecb9c590/src/sprites.c)
- [`unpack.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/p2/unpack.c)
- [`screen.c`](https://github.com/cyxx/blues/blob/d4b94bbc15d04273b3aa7d04f320c9a60c5c1e0e/p2/screen.c)
- [`titus.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/titus.py)
