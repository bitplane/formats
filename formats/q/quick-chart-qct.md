---
id: quick-chart-qct
name: "Quick Chart map (QCT, QC3)"
also_known_as: ["Memory-Map chart", "QC3"]
kinds: ["raster"]
extensions: ["qct", "qc3"]
mime_types: []
platforms: ["Windows"]
developers: ["Memory-Map"]
first_released: "<=2008"
date_basis: "sourced limit: the first unofficial specification is dated 1 November 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Quick Chart map (QCT, QC3)

Large scanned maps with up to 128 colours, made so that a small device can show any part at any scale quickly. The map is cut into tiles, and each tile is packed in the way that suits it best. The file also says which place on Earth each pixel shows.

## How to recognise it

`FF D5 23 14` at the start is a map, and `FE D5 23 14` a file with information only. The next 4 bytes are the version. A QC3 picture file starts with `82 F2 4D 48`.

## Versions and variants

| Version | Meaning |
|---|---|
| 2 | normal file |
| 4 | with a licence; tiles can be encrypted |
| `20000001` hex | QC3: the `.qct` file holds only the information, and the picture is in a second file |

## What opens it

| Program | What it does |
|---|---|
| [GPXSee](https://github.com/tumic0/GPXSee) | shows QCT maps, not QC3 |
| [qct2png](https://github.com/howff/qct2png) | converts to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Craig Shelley: The Quick Chart File Format Specification 1.03](https://github.com/craigshelley/QuickChart/blob/00de74cca1150267a120d41d870dc7ff78f7510c/Specification/The%20Quick%20Chart%20File%20Format%20Specification%201.03.pdf), 2011, unofficial, with a chapter on QC3 by Mark Bryant
- [Page about the specification](https://www.etheus.net/Quick_Chart_File_Format)
- GPXSee, [`qctmap.cpp`](https://github.com/tumic0/GPXSee/blob/5264122b6f083bb1311017f9239ecb0dc5f42c72/src/map/qctmap.cpp)

## Samples

None recorded yet.

## Original software

- [Memory-Map Navigator 6.4.3](https://memory-map.com/downloads/index.html) for Windows, from the maker's site. It also offers apps for other systems and a [history of the versions](https://memory-map.com/downloads/pc-version-history/index.html).

## Related formats

- [BSB](../b/bsb.md)
- [MBTiles](../m/mbtiles.md)

## Technical specification

Numbers have 4 bytes, low byte first. Offsets count from the start of the file.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 4 | version |
| 8 | 4 | width in tiles |
| 12 | 4 | height in tiles |
| 16 | 48 | twelve offsets of texts: title, name, identifier, edition, revision, keywords, copyright, scale, datum, depths, heights, projection |
| 64 | 4 | flags |
| 68 | 12 | offset of the original file name, its size, its date |
| 80 | 4 | 0 |
| 84 | 4 | offset of more information |
| 88 | 8 | number of points of the outline, and their offset. A point is latitude and longitude, 8 bytes each (double) |
| 96 | 320 | 40 doubles, see below |
| 416 | 1024 | 256 colours: blue, green, red, 0. Only the first 128 are used |
| 1440 | 16384 | 128 × 128 table: which colour lies between two others |
| 17824 | 4 for each tile | offsets of the tiles, row by row |

Texts end with a zero. The table of mixed colours is for making the map smaller. It prefers roads and writing to the background.

**Tiles.** A tile has 64 × 64 pixels. Its rows are not in order: the row number has its six bits turned round. So the rows come as 0, 32, 16, 48, 8, 40 and so on. Half of the data is enough for every second row.

The first byte b says how the tile is packed:

| b | Packing |
|---|---|
| 0 or 255 | Huffman |
| 128 to 254 | packed pixels with 256 - b colours |
| 1 to 127 | runs with b colours |

For the last two, a list follows with one byte for each colour, its number in the big palette. The number of bits for a colour is the smallest that fits the list: 1 for two colours, 2 for up to four, 3 for up to eight.

- *Packed pixels:* groups of 4 bytes, read as one number. The first pixel is in the lowest bits. Bits at the top that are too few for another pixel are left over.
- *Runs:* one byte each. The low bits are the colour, and the rest is how often it comes.
- *Huffman:* the tree comes first. A byte under 128 is a colour of the big palette. A byte over 128 is a fork: for a bit 0 go on to the next byte, for a bit 1 jump ahead by 257 minus the byte, counted from the fork itself. The byte 128 is a fork with a long jump: two more bytes follow, low byte first, and the jump is 65537 minus their number, plus 2. The tree ends when it has one more colour than forks. Then come the bits, lowest bit of each byte first. A tree of only one colour is a tile of that colour, without bits.

**Places on Earth.** The 40 values are four sets of ten: one each for x and y from longitude and latitude, and for latitude and longitude from x and y. Each set is a polynomial of the third degree. With X as the first variable and Y as the second, the order in the two sets for the way from the map to the Earth is 1, X, Y, X², XY, Y², X³, X²Y, XY², Y³. In the other two sets, latitude is Y and longitude X, and the order is 1, Y, X, Y², XY, X², Y³, Y²X, YX², X³. Then a small shift from the extra information is added to latitude and longitude.

**QC3 picture file.** The header has ten numbers: the mark, version 1, a value for encryption, width and height in tiles, and five zeros. Then come the offsets of the tiles with 8 bytes each. 0 is a tile that is missing and can be loaded from the internet, and -1 a tile that doesn't exist. A tile has 1024 × 1024 pixels, with the rows again in turned order, now with ten bits. All sizes in it count in units of 4 bytes.

| Offset in the tile | Size | Meaning |
|---|---|---|
| 0 | 40 | how much of the data is needed for 1024, 512, ... 2 rows |
| 40 | 4 | size of all the data |
| 44 | 10 | a checksum for each of the ten sizes |
| 54 | 22 | 0 |
| 76 | 4 | size of the Huffman tree |
| 80 | - | tree, then the bits, from a multiple of 4 bytes on |

The tree has numbers of 2 bytes with a sign. A negative one is a fork, with a jump of (NOT number) × 2 + 4 bytes. Others are a colour in the low byte and a class in the high byte, which says how the length of the run follows in the bits, highest bit first:

| Class | Bits | Length |
|---|---|---|
| 0 | 0 | 1 |
| 1 | 2 | 2 to 5 |
| 2 | 4 | 6 to 21 |
| 3 | 8 | 22 to 277 |

## Open questions and notes

- The specification comes from looking at files, not from the maker, and says itself that it is incomplete. GPXSee's program agrees with it on QCT. For QC3 only the specification was found.
- In one place the specification gives the picture file of QC3 the ending `.qct`, in others `.qc3`.
- How protected maps are encrypted is described there. This page leaves it out.

## Sources

- Date: <https://github.com/craigshelley/QuickChart/blob/00de74cca1150267a120d41d870dc7ff78f7510c/Specification/The%20Quick%20Chart%20File%20Format%20Specification%201.03.pdf>
- [Craig Shelley: The Quick Chart File Format Specification 1.03](https://github.com/craigshelley/QuickChart/blob/00de74cca1150267a120d41d870dc7ff78f7510c/Specification/The%20Quick%20Chart%20File%20Format%20Specification%201.03.pdf)
- [Page about the specification](https://www.etheus.net/Quick_Chart_File_Format)
- [`qctmap.cpp`](https://github.com/tumic0/GPXSee/blob/5264122b6f083bb1311017f9239ecb0dc5f42c72/src/map/qctmap.cpp)
