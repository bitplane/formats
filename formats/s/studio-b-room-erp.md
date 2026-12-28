---
id: studio-b-room-erp
name: "Studio B-Room ERP picture"
also_known_as: ["ERP"]
kinds: ["raster"]
extensions: ["erp"]
mime_types: []
platforms: ["Windows"]
developers: ["Studio B-Room"]
first_released: "<=2003"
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

# Studio B-Room ERP picture

A picture with 8 or 24 bits per pixel from Windows visual novels of Studio B-Room. It has simple runs, but everything in it is scrambled with tables of numbers.

## How to recognise it

The bytes 1 to 3 of the file are `45 59 26`. Byte 0 combined with 7D hex by exclusive or gives a number from 0 to 30.

## Versions and variants

The header has a method from 0 to 12. It says how the runs of a 24-bit picture are ordered.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all methods |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageERP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/BRoom/ImageERP.cs): the whole format with all tables, and the date

## Samples

None recorded yet.

## Original software

Not found. Archive.org has nothing under the names of the game and its maker. A web search found no site of the maker.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first. "Combined" always means by exclusive or.

**Header.** Its 20 bytes are combined with a fixed row of 20 bytes, which stands in the source. The result:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | n, a number from 0 to 30 |
| 0x01 | 3 | 0 |
| 0x04 | 4 | bits per pixel, 8 or 24, combined with a number from a table |
| 0x08 | 4 | width divided by 4, combined with a number from a table |
| 0x0C | 4 | height divided by 4, combined with a number from a table |
| 0x10 | 4 | method, combined with n |

There are three sets of tables, and n is the place in each table. The file doesn't say which set is right. GARbro takes the last set that gives 8 or 24 bits.

**8 bits.** At 0x14 stands a palette with 256 colours: blue, green, red, one unused byte. After it come pairs of two bytes. The first one combined with 0D hex is the colour, the second one combined with 09 hex is the number of pixels.

**24 bits.** The values of each colour and the counts are combined with running keys. For each colour a table gives the start of its key and another the step. The key of the counts starts at n combined with 68 hex, and its step comes from a table too. After each use the step is added to the key. If the sum is above 255, 255 is taken away. A count is also combined with E9 hex.

| Method | Order of the data |
|---|---|
| 0 | runs of 4 bytes: blue, green, red, count |
| 1 to 6 | first all counts, ended by a count of 0. Then for each colour one value per run |
| 7 to 12 | for each colour its own pairs of value and count, ended by a count of 0 |

A count of 0 in method 0 gives no pixel, but the keys still take their step.

The order of the colours in methods 1 to 6 is red-green-blue, red-blue-green, green-red-blue, green-blue-red, blue-red-green, blue-green-red. Methods 7 to 12 have the same six orders. There the key of the counts starts anew for each colour.

The top row comes first, without padding.

## Open questions and notes

- The tables are not repeated here. They are in the linked source.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageERP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/BRoom/ImageERP.cs)
