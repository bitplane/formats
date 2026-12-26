---
id: miamisoft-mia
name: "Miamisoft MIA picture"
also_known_as: ["MIA", "CoB42"]
kinds: ["raster"]
extensions: ["mia"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Miamisoft"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Miamisoft MIA picture

A picture with 16 colours for the PC-98, from the game maker Miamisoft. It is packed in units of 4 pixels, with copies and moving lists of colours.

## How to recognise it

The text `CoB42` stands at offset 0x0A.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMIA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Miami/ImageMIA.cs): header and packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Pi (image format)](../p/pi-image-format.md): a PC-98 format that also uses moving lists of colours

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 6 | not known; GARbro lists a file that starts with 40 00 00 00 hex |
| 0x06 | 2 | width, low byte first |
| 0x08 | 2 | height, low byte first |
| 0x0A | 5 | `CoB42` |
| 0x10 | 48 | 16 colours, one byte each for green, red and blue, 0 to 15 |
| 0x40 | 6 | table of the ways to copy |
| 0x46 | | the packed pixels |

**Order.** A unit is 4 pixels side by side. The units fill a column of 4 pixels width from top to bottom, then the next column to the right.

**Numbers.** The bits are read from the lowest one of each byte. A number is the count of 0 bits before the next 1 bit.

**Packing.** Read a number for each step:

- 0: a new unit. For each of its 4 pixels, from left to right, read a number: the place of its colour in a list. There is one list for each colour that came before. "Before" means the last pixel that was coded in this way, not the neighbour in the picture: copied units don't count. The list for colour a starts as a, a + 1, a + 2 and so on, going on with 0 after 15. The colour found moves to the front of the list. The very first pixel uses an extra list, 0 to 15.
- 1 to 5: a copy. The byte at place (number − 1) of the table gives the way. Then a second number follows; that number plus 1 is the count of units.

| Way | Copies from |
|---|---|
| 1 | 1 unit up |
| 2 | 2 units up |
| 3 | 4 units up |
| 4 | the column to the left, same rows |
| 5 | 1 unit up, but with pixels 1 and 2 swapped, and 3 and 4 |

Above the top of a column lies the end of the column before. With way 5 only the first unit is a swapped copy of the one before; the others are copies from 2 units up.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageMIA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Miami/ImageMIA.cs)
