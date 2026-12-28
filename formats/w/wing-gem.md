---
id: wing-gem
name: "Wing GEM picture"
also_known_as: ["GEM"]
kinds: ["raster"]
extensions: ["gem"]
mime_types: []
platforms: ["Windows"]
developers: ["Wing", "Hachimitsu"]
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

# Wing GEM picture

A picture with 32 bits per pixel from Windows visual novels of the makers Wing and Hachimitsu.

## How to recognise it

The file starts with the bytes `0A 00 14 00` or `0A 00 32 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGEM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Wing/ImageGEM.cs): the whole format, with the date

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the makers. No web search was made.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | 10 |
| 0x02 | 2 | 50 = with opacity, 20 = without |
| 0x04 | 2 | method: 100 = differences, 230 = plain values |
| 0x06 | 2 | bits per pixel, always 32 |
| 0x08 | 2 | height |
| 0x0A | 2 | width |
| 0x0C | 4 | not known |
| 0x10 | | packed pixels |

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Differences.** With method 100 the top row and the left column are plain. For every other pixel add to blue, green and red: the value to the left, plus the value above, minus the value above and to the left. Sums are kept to 8 bits. The fourth byte is not changed.

A pixel is blue, green, red and one more byte. With opacity, that byte is the opacity with all bits turned over. The top row comes first.

## Open questions and notes

- GEM is also the ending of [vector files of the GEM desktop](../g/gem-vdi-metafile.md) and others. They have nothing to do with this one.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageGEM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Wing/ImageGEM.cs)
