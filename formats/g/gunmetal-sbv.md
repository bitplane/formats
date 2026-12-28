---
id: gunmetal-sbv
name: "SBV video (Gunmetal)"
also_known_as: []
kinds: ["animation"]
extensions: ["sbv"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Mad Genius Software"]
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
needs: []
---

# SBV video (Gunmetal)

The films of the game Gunmetal. They are packed with a wavelet transform: a tiny picture is made larger in three steps, and the details for each step are stored in small blocks. Every frame is complete in itself.

## How to recognise it

The file starts with the letters `SBV0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/sbv.rs`: a reader
- [SBV, an unusual game codec](https://codecs.multimedia.cx/2026/08/sbv-an-unusual-game-codec/), by the reader's author, August 2026

## Samples

- In `Gunmetal.zip` of the first item below: `Vid/Intro.sbv` (2,811,092 bytes) and `Vid/winner.sbv` (183,788 bytes)

## Original software

- [Gunmetal 0.99, demo](https://archive.org/details/Gunmetal)
- [Gunmetal 1.30, demo](https://archive.org/details/gundemo2)
- [Gunmetal 1.0](https://archive.org/details/gunmetal_dos), DOS, disc

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `SBV0` |
| 4 | 4 | width, a multiple of 8 |
| 8 | 4 | height, a multiple of 8 |
| 12 | 4 | number of frames n |
| 16 | 8n | for each frame: time at which it ends, in thousandths of a second, and offset of its end (4 bytes each) |

The offsets count from the end of this table. So the first frame starts there, and each other one at the end of the one before.

**Frame.** Three planes follow one another: brightness y with the full size, then u and v with half the width and half the height. Each plane starts with two numbers of 4 bytes with a sign, lowest value lo and highest value hi. Then comes a byte c for each square of 8 × 8 places. The top left place of the square gets lo + c × (hi − lo) / 256. All others are 0 at first.

Then three steps follow, with a distance s of 4, 2 and 1 between the places. In each the details are read, and then the plane is put together.

**Details.** The plane is divided into blocks of b × b places at the distance s. b is 4 for the first step and 8 for the other two. A block has b × b × 3 / 4 details. They are bits: a number of 4 bytes is read from the stream when no bit is left, and its highest bit comes first. The rest of the last number of a plane isn't used.

The mode and the scale start at 0 in each step and go on from block to block:

1. Change of the mode: the number of bits 1 before a 0. If it isn't 0, one more bit follows, 1 = minus.
2. If the mode is now 0, all details are 0, and the block is done.
3. Change of the scale z, coded in the same way.
4. One bit: turned.
5. The details:

| Mode | Details |
|---|---|
| 1 | before each group of four one bit: 0 = all four are 0. Otherwise a 0 for each detail that is 0, or 1 and a sign (1 = minus) for 2<sup>z</sup> |
| 3 | the same, but after the sign comes the number of bits 1 before a 0, and the value is (number + 1) × 2<sup>z</sup> |
| 2, 4–16 | numbers of n bits, n = 2 for mode 2 and mode − 1 for the others. The value is the number less 2<sup>n−1</sup>. The number 0 stands for four details that are 0. z has no effect |

*Places.* The details belong to the places whose row or column in the block is odd. For each pair of rows there are first b / 2 details for the odd columns of the even row, then b details for the odd row. If the block is turned and the mode is 1, 2 or 3, rows and columns change roles: for each pair of columns first b / 2 details for the odd rows of the even column, then b for the odd column.

**Putting together** with the distance s, first down the columns, then along the rows. For places p = 0, 2 s, 4 s … as long as p is less than the length less 2 s:

- value(p + 2 s) becomes less by (value(p + s) + value(p + 3 s) + 2) / 4
- value(p + s) becomes more by (value(p) + value(p + 2 s) + 1) / 2

The divisions round down. At the end the last place, length − s, gets the value of the place before it, length − 2 s, added.

**Colours:** red = (y + u + 8) / 16, green = (y − u − v + 8) / 16, blue = (y + v + 8) / 16, cut to 0 to 255. u and v count for 2 × 2 pixels.

## Open questions and notes

- No sound is stored in the file.
- This rests on one reader. No search for a second one was made.

## Sources

- Date, maker, platforms: [Gunmetal at archive.org](https://archive.org/details/Gunmetal)
- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
