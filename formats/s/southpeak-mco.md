---
id: southpeak-mco
name: "SouthPeak Interactive puzzle library (MCO)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["mco"]
mime_types: []
platforms: ["Windows"]
developers: ["SouthPeak Interactive"]
first_released: "<=1997"
date_basis: "sourced limit: the date of a file in the demo of Temujin"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "second reader"]
---

# SouthPeak Interactive puzzle library (MCO)

A library of pictures from several games by SouthPeak Interactive. Its pictures have 15-bit colours and are packed with short copies from the pixels around.

## How to recognise it

The file begins with a text: a line feed and a carriage return, `Copyright`, and at 0x14 `by SouthPeak Interactive`. At 0x95 is the sentence `Kilroy was here.`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV game tool](https://nihav.org/game_tool.html) | takes the pictures out as PPM files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/archives/mco.rs` and `src/input/detect.rs`: a reader

## Samples

- [Demo of Temujin](https://archive.org/details/Temujin_playable_demo), `Temujin_demo/RENDE.MCO` in the ZIP file, 7,129,482 bytes
- [Dark Side of the Moon](https://archive.org/details/DARKSIDE3), `DSOM/rende.mco` on each of the 6 discs, 55,011,388 bytes

## Original software

- [Temujin, demo](https://archive.org/details/Temujin_playable_demo), Windows, 1997
- [Temujin](https://archive.org/details/TemujinUSA), Windows, 1997, 6 discs
- [Dark Side of the Moon](https://archive.org/details/DARKSIDE3), Windows, 1998, 6 discs

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0xFC | 4 | version, 1 to 3 |
| 0x100 | 4 | 0x18 |
| 0x104 | 4 | unknown |
| 0x108 | 4 | size of the first part |
| 0x10C | 4 | offset of the table |
| 0x110 | 4 | size of the table |
| 0x114 | 8 | two more offsets |

**Table.** A count (4), an offset of a name (4), a second count c (4), an offset of a name (4) and c × 4 bytes. The reader only takes files where the first count is 0. Then groups follow until the end of the table: a count (4), an offset of a name (4), and for each item its offset in the file (4) and 4 bytes 0.

**Item.** The size of what follows (4), then `r16c`, width (2), height (2) and the packed pixels. Items with other letters aren't known.

**Packing.** Read a byte b.

- Below 0x80: a new pixel. b is its upper byte, the next byte the lower one. The lowest 5 bits are blue, then 5 green and 5 red.
- From 0x80 on: b − 0x80 is the number of an entry in the list below. An entry has x, y and a length. Copy that many pixels one by one, starting x pixels to the side and y rows away from the place of the next pixel. The copy may run into pixels that it has just written.

The list, from 0 on, 8 entries in each row:

```
 -2, 0, 2   -3, 0, 3    0,-2, 2    0,-2, 4    0,-2, 3   -1, 0, 1    0,-1, 1    0,-1, 2
  0,-2, 5   -2, 0, 1   -4, 0, 4    0,-2, 6   -1,-1, 2    0,-1,16    0,-2, 1    0,-1, 3
 -3, 0, 2    0,-2, 7    1,-1, 2    1,-1, 1   -1,-2,16    1,-2,16    1,-1, 3   -2,-1, 3
 -1,-1, 1    0,-3, 2    0,-4,16    0,-4, 3   -2,-1, 2   -6, 0, 6    2,-1, 2    2,-1, 3
  0,-4, 4    0,-3, 3   -1,-1, 3    1,-2, 3   -1,-2, 2    0,-2, 8   -4, 0, 3  -16, 0,16
  0,-4, 5    0,-4, 2    1,-2, 2    2,-1, 4   -1,-2, 3    0,-4, 6    0,-2,16    0,-1, 4
 -4, 0, 2   -1,-2, 4    2,-1, 1    0,-2, 9   -1,-2, 5    0,-3, 4   -2,-1, 4    3,-1, 2
 -2,-1, 1   -3,-1, 2    1,-1, 4   -3,-1, 3   -3, 0, 1   -6, 0, 3   -6, 0, 4   -2,-2, 3
 -1,-1, 4    0,-3, 1   -2,-2,16    0,-4, 7   -6, 0, 5    0,-2,10   -1,-4,16    2,-2,16
 -5, 0, 5    3,-1, 3    0,-5, 3    2,-2, 2    1,-2, 4    0,-2,11    1,-2, 6    0,-6, 4
  1,-2, 5   -1,-2, 6    0,-5, 2   -2,-2, 2    0,-6, 5    2,-2, 3   -1,-2, 1    0,-6, 3
  0,-4, 8   -1,-3, 2   -5, 0, 3   -5, 0, 2   -4,-1, 3    1,-2, 1   -2,-1, 5   -6, 0, 2
 -4,-1, 2    1,-1, 5   -2,-2, 4    1,-3, 2    4,-1, 3    3,-1, 1    1,-3, 3    2,-1, 5
 -3,-1, 4   -1,-2, 7    0,-5, 4   -1,-2, 8    2,-2, 4    3,-1, 4   -5, 0, 4    5,-1, 3
 -4,-2, 3   -4,-2, 4   -4,-1, 4   -1,-1, 5    4,-1, 2    1,-2,10    0,-8, 4    0,-6, 2
 -3,-2, 2   -3,-1, 1   -3,-3, 3    0,-6, 6   -5,-1, 3   -8, 0, 3    3,-2, 4    3,-2, 3
```

## Open questions and notes

- The highest bit of a pixel is always 0, because a byte from 0x80 on means a copy.
- Still to find: the kinds of items besides `r16c`
- Still to find: the names inside the file

## Sources

- Date: `RENDE.MCO` of 28 May 1997 in the [demo of Temujin](https://archive.org/details/Temujin_playable_demo)
- [NihAV game tool](https://nihav.org/game_tool.html)
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
