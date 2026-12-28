---
id: hill-field-picture
name: "Hill Field IMG and IMA picture"
also_known_as: ["IMG", "IMA"]
kinds: ["raster"]
extensions: ["img", "ima"]
mime_types: []
platforms: ["Windows"]
developers: ["Hill Field", "Easy Mode"]
first_released: "<=1999"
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

# Hill Field IMG and IMA picture

Plain pictures in full colour of the visual novel engine Hill Field. IMG has only colours. IMA holds the same data with a mask behind them.

## How to recognise it

There is no signature. An IMG file is 8 or 10 bytes longer than width × height × 3. An IMA file starts with four zeroes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both; IMG only with this ending |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageIMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/HillField/ImageIMG.cs): IMG
- [GARbro, `ImageIMA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/HillField/ImageIMA.cs): IMA

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the game Zero Jikan (1999), which GARbro names.

## Related formats

None known.

## Technical specification

All numbers have 4 bytes, the low byte first.

**IMG:** width, height, then the pixels: blue, green, red, the bottom row first, without padding. Some files have 2 more bytes at the end.

**IMA:**

| Offset | Meaning |
|---|---|
| 0x00 | 0 |
| 0x04 | length of the picture, counted from offset 8 |
| 0x08 | width |
| 0x0C | height |
| 0x10 | pixels, as in IMG |
| 8 + length | mask: one byte per pixel, 0 = solid, 255 = clear, the bottom row first |

So the part from offset 8 is built like a whole IMG file.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageIMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/HillField/ImageIMG.cs)
- [GARbro, `ImageIMA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/HillField/ImageIMA.cs)
