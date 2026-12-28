---
id: liddell-bpa
name: "Liddell BPA picture"
also_known_as: ["BPA"]
kinds: ["raster"]
extensions: ["bpa"]
mime_types: []
platforms: ["Windows"]
developers: ["Liddell"]
first_released: "<=2002"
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

# Liddell BPA picture

A packed picture with 256 colours, or with whole colours, from the visual novel maker Liddell. Every piece of 16 bytes has its own way of packing.

## How to recognise it

The file starts with `-BPA-`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it; see the note on widths |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBPA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Liddell/ImageBPA.cs): header and packing
- [GARbro, `ArcFLK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Liddell/ArcFLK.cs): the archive around these pictures, with the date

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the maker and its games. The web archive's list for liddell.co.jp, the likely address of the maker, has no program.

## Related formats

None known.

## Technical specification

All numbers have 2 bytes, the low byte first, unless the table says otherwise.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 5 | `-BPA-` |
| 0x05 | 1 | not known |
| 0x06 | 2 | width |
| 0x08 | 2 | height |
| 0x0A | 2 | number of colours in the palette |
| 0x0C | 2 | where the palette starts, 0 = none |
| 0x0E | 2 | where the pixels start |
| 0x10 | 1 | bytes per pixel, used if there is no palette |

With a palette the picture has 8 bits per pixel. A palette colour has 3 bytes: red, green, blue.

**Order.** Pictures without a palette are stored one channel after the other, blue first. After each of these channels one byte is skipped. In a channel the top row comes first. The width is rounded up to a multiple of 4.

**Packing.** A row is cut into pieces of 16 bytes; the last one may be shorter. A control byte holds the ways for four pieces, 2 bits each, from the highest bits down. Each row starts with a new control byte.

- Way 0: the bytes of the piece follow as they are.
- Way 1: a value and a count follow, one byte each. The value is written that many times.
- Way 2: a mask of 2 bytes follows, then a value. Go through the mask from the highest bit: 1 = the value; 0 = a new byte, taken from after the value.
- Way 3: codes of bits, read from the highest bit of the next byte on. They use a list of the 6 last values, which starts as six zeroes:

| Code | Meaning |
|---|---|
| 0 | the value at place 0 |
| 10 | the value at place 1 |
| 110 and 2 bits | the value at place 2, 3, 4 or 5 |
| 111 and 8 bits | a new value |

After each code of way 3 its value moves to the front of the list. A new value pushes out the one at place 5. When the piece is full, the rest of the byte is dropped, and GARbro always skips one more byte.

The value of ways 1 and 2 also goes to the front of the list. If it was not among the first five places, the one at place 5 falls out.

At the start of each channel places 0, 4 and 5 are set to 0; the others keep their values.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- GARbro unpacks with a width rounded up to 4 pixels, but shows pictures with whole colours with rows filled up to 4 bytes. If the width isn't a multiple of 4, the two don't fit.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageBPA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Liddell/ImageBPA.cs)
- [GARbro, `ArcFLK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Liddell/ArcFLK.cs)
