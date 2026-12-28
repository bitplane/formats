---
id: leaf-yani
name: "Leaf YANI animation"
also_known_as: ["YANI", "ANI"]
kinds: ["animation", "raster"]
extensions: ["ani"]
mime_types: []
platforms: ["Windows"]
developers: ["Leaf (Aquaplus)"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Leaf YANI animation

A short animation from Windows visual novels of Leaf, a label of the Japanese company Aquaplus. All frames have the same size, and each is packed for itself. The maker published the source of a game that plays it, under the GNU General Public License.

## How to recognise it

Starts with the text `YANI`. A Windows animated cursor with the same ending starts with `RIFF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Crass](https://github.com/shangjiaxuan/Crass-source) | writes each frame as a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The maker's own source, `graphic.cpp`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/%E9%8E%96/source/graphic.cpp) (in Japanese): `LoadBmpAnime` reads the file, and [`graphic.h`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/%E9%8E%96/source/graphic.h) has the header
- [Crass, `Leaf.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Leaf/Leaf.cpp): from 2009

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf LGF picture](../l/leaf-lgf.md): the still picture of the same games

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `YANI` |
| 4 | 2 | number of frames |
| 6 | 2 | number of times it is played |
| 8 | 1 | frames to skip: how slowly it is played |
| 9 | 1 | bits for each pixel: 8, 9, 24 or 32; 9 is read as 8 |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 2 | shift to the right on the screen |
| 16 | 2 | shift down |

Then follows a list with 8 bytes for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the frame in the file |
| 4 | 4 | size in the file. When the top bit is set, the frame isn't packed |

With 8 bits a palette for each frame comes next, each 256 colours of blue, green, red, alpha.

A packed frame is a u32 with the unpacked size and then LZSS data. LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

The pixels have the same order as in [Leaf LGF picture](../l/leaf-lgf.md), with the top row first. The maker's program copies the frames one below the other into one tall picture.

## Open questions and notes

- Crass gives other meanings to the bytes 6 to 8, and calls them unknown.
- The depths 24 and 32 follow from the way the maker's program works out the size of a frame (bits divided by 8). Crass writes 8 and 32 bits.
- Neither source says whether the rows are filled up to 4 bytes. The maker's program puts the frames together by width x bytes for each pixel.

## Sources

- [The maker's own source, `graphic.cpp`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/%E9%8E%96/source/graphic.cpp)
- [`graphic.h`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/%E9%8E%96/source/graphic.h)
- [Crass, `Leaf.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Leaf/Leaf.cpp)
