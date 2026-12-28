---
id: city-building-sg
name: "City-building games graphics (SG2, SG3 and 555)"
also_known_as: ["SG2", "SG3", "555"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["sg2", "sg3", "555"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Impressions Games"]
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
needs: ["date"]
---

# City-building games graphics (SG2, SG3 and 555)

Buildings, people and screens of the city-building games Caesar III, Pharaoh, Zeus and Emperor. The `.sg2` or `.sg3` file is a list of all pictures, and the pixels are in one or more `.555` files.

## How to recognise it

There is no signature. In an SG3 file the first 4-byte number is the length of the file; in an SG2 file it is 74,480 or 522,680. The second number is the version: 207, 211, 213 or 214.

## Versions and variants

| Version | Used by | What changed |
|---|---|---|
| 207 | demo of Caesar III, SG2 | room for 50 groups |
| 211 | Caesar III, SG2 | room for 100 groups |
| 213 | SG3 | room for 200 groups; mirrored pictures |
| 214 | SG3 | each picture has 8 more bytes for a mask with soft edges |

## What opens it

| Program | What it does |
|---|---|
| [citybuilding-tools](https://github.com/bvschaik/citybuilding-tools) | SGReader shows the pictures and saves them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SG file format](https://github.com/bvschaik/citybuilding-tools/wiki/SG-file-format), by Bianca van Schaik: every known field, with drawings of the building tiles
- [`sgfile.cpp`](https://github.com/bvschaik/citybuilding-tools/blob/ea749c6e8bfa14ccb2ce5f1565b8f0501124a053/sgreader/sgfile.cpp), [`sgbitmap.cpp`](https://github.com/bvschaik/citybuilding-tools/blob/ea749c6e8bfa14ccb2ce5f1565b8f0501124a053/sgreader/sgbitmap.cpp) and [`sgimage.cpp`](https://github.com/bvschaik/citybuilding-tools/blob/ea749c6e8bfa14ccb2ce5f1565b8f0501124a053/sgreader/sgimage.cpp): her reader

## Samples

- [Caesar III](https://archive.org/details/Caesar_III_Sierra_Studios_Impressions_1998): `555/0_fired.555` and `555/01b.555` of 18 September 1998, with other `.555` and `.sg2` files (not opened)

## Original software

- [Caesar III](https://archive.org/details/Caesar_III_Sierra_Studios_Impressions_1998), Impressions and Sierra, 1998, the CD, for Windows
- [Caesar III, American edition](https://archive.org/details/CaesarIIIUSA), 1998
- [Caesar III, demo](https://archive.org/details/CaesarIiiDemo), 1998, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

### SG file

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the file |
| 4 | 4 | version |
| 8 | 4 | not known |
| 12 | 4 | number of picture records with room in the file |
| 16 | 4 | number of picture records in use |
| 20 | 4 | number of groups |
| 24 | 4 | not known; has to do with the number of groups |
| 28 | 4 | length of all pixel data |
| 32 | 4 | length of the `.555` file with the same name |
| 36 | 4 | length of the pixel data in other `.555` files |
| 40 | 40 | not known |
| 80 | 600 | 300 numbers of 2 bytes: for each kind of thing in the game, the number of its first picture |
| 680 | 200 each | groups; there is always room for 50, 100 or 200 of them, see the table of versions |

The picture records follow, 64 bytes each, or 72 from version 214 on. The first record is empty.

A group has 65 bytes for a file name, 51 for a note, then 4 bytes each for width, height, number of pictures, first and last picture; 64 bytes are not known.

A picture record:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place in the `.555` file |
| 4 | 4 | length of the data |
| 8 | 4 | length of the part that isn't packed |
| 12 | 4 | 0 |
| 16 | 4 | not 0: the picture is a mirror image of another; see below |
| 20 | 2 | width |
| 22 | 2 | height |
| 24 | 6 | not known |
| 30 | 2 | number of pictures in the animation |
| 32 | 2 | not known |
| 34 | 2 | x offset of the animation |
| 36 | 2 | y offset |
| 38 | 10 | not known |
| 48 | 1 | 1: the animation also runs backwards |
| 49 | 1 | not known |
| 50 | 1 | kind: 30 is a building in slanted view, others (0, 1, 10, 12, 13, 20) are plain |
| 51 | 1 | 1: packed |
| 52 | 1 | 1: the data is in another `.555` file, named like the group with `.555` at the end |
| 53 | 1 | 1: partly packed |
| 54 | 1 | not known |
| 55 | 1 | size of a building in tiles; 0: work it out from the height. Only the reader's source has this |
| 56 | 1 | number of the group |
| 57 | 1 | not known |
| 58 | 1 | speed of the animation |
| 59 | 5 | not known |
| 64 | 4 | version 214: place of the mask |
| 68 | 4 | version 214: length of the mask |

For data in another `.555` file the place counts from 1. The number at 16 is negative in the reader's source: it says how many records back the original picture is, which has to be mirrored left to right. The wiki calls it a place in the `.555` file.

### Pixels

A pixel has 2 bytes, low byte first: bits 10–14 red, 5–9 green, 0–4 blue. 0xF81F is clear. Rows run from the top.

Packed data is a chain of commands. The byte 255 is followed by a byte with the number of clear pixels to skip. Any other byte n is followed by n pixels. A command can run on over the end of a row.

### Buildings (kind 30)

The ground of the building comes first and isn't packed. It is a diamond made of tiles. A tile is 58 × 30 pixels (1,800 bytes), in Emperor 78 × 40 (3,200 bytes). Only the pixels inside the diamond are stored: rows of 2, 6, 10 … pixels up to the full width twice, and back to 2. The tiles follow each other in rows from the top corner of the diamond down, from left to right. Neighbours in a row are the width of a tile plus 2 pixels apart.

The width of the picture w gives the height of the ground, (w + 2) / 2, and the ground is at the bottom of the picture. What stands above it follows as packed data and is drawn from the top of the picture.

### Mask of version 214

The mask lies right behind the data of its picture. It uses the same commands with 1 byte for each pixel, of which the reader takes the low 5 bits: 0 is clear, 31 is solid.

## Open questions and notes

- The reader notes that the last picture in some Caesar III files is 4 bytes short.

## Sources

- <https://en.wikipedia.org/wiki/Caesar_III>: year of the game
- [SG file format](https://github.com/bvschaik/citybuilding-tools/wiki/SG-file-format)
- [`sgfile.cpp`](https://github.com/bvschaik/citybuilding-tools/blob/ea749c6e8bfa14ccb2ce5f1565b8f0501124a053/sgreader/sgfile.cpp)
- [`sgbitmap.cpp`](https://github.com/bvschaik/citybuilding-tools/blob/ea749c6e8bfa14ccb2ce5f1565b8f0501124a053/sgreader/sgbitmap.cpp)
- [`sgimage.cpp`](https://github.com/bvschaik/citybuilding-tools/blob/ea749c6e8bfa14ccb2ce5f1565b8f0501124a053/sgreader/sgimage.cpp)
