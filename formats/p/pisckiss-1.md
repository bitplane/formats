---
id: pisckiss-1
name: "Pisckiss .1 picture"
also_known_as: ["BMP/PISCKISS"]
kinds: ["raster"]
extensions: ["1"]
mime_types: []
platforms: ["Windows"]
developers: ["Pisckiss"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Pisckiss .1 picture

A plain picture with 24 bits per pixel from the visual novel maker Pisckiss. In the header the digits of the width and the height are mixed.

## How to recognise it

There is no signature. In the first byte bits 1 and 6 (value 42 hex) are clear, and the length of the file must fit the width and the height.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `Image1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Pisckiss/Image1.cs): header and pixels

## Samples

None recorded yet.

## Original software

- [Schrei-Ten](https://archive.org/details/SchreiTen) (Pisckiss, 20 February 2004, Windows)

## Related formats

None known.

## Technical specification

**Header, 5 bytes.** The first byte isn't known apart from the two bits above. The next four bytes hold width and height, 4 bits in each half byte, the lowest digit first:

| Byte | Lower half | Upper half |
|---|---|---|
| 1 | width, digit 0 | height, digit 0 |
| 2 | height, digit 1 | width, digit 1 |
| 3 | width, digit 2 | height, digit 2 |
| 4 | height, digit 3 | width, digit 3 |

From offset 5 on come the pixels: blue, green, red. Each row is filled up to a multiple of 4 bytes. The bottom row comes first.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `Image1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Pisckiss/Image1.cs)
