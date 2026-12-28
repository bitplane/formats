---
id: types-tpgf
name: "Types TPGF picture"
also_known_as: ["TPGF"]
kinds: ["raster"]
extensions: ["tpgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Types"]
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

# Types TPGF picture

A picture with 24 or 8 bits per pixel from Windows visual novels of the maker Types. Each row is stored as small differences that are packed bit by bit.

## How to recognise it

`TPGF` stands at offset 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it, with the opacity |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTPGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Types/ImageTPGF.cs): the whole format
- [GARbro, `ArcARC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Types/ArcARC.cs): the archive of this maker

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the maker Types. A web search found no site of the maker.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | not known |
| 0x04 | 4 | `TPGF` |
| 0x08 | 2 | width |
| 0x0A | 2 | height |
| 0x0C | 1 | bits per pixel: 24 or 8 |
| 0x0D | | packed rows |

The top row comes first. With 24 bits each row has three parts: blue, green, red. With 8 bits it has one part. Bits are used from the highest of each byte down, and the parts follow each other without a gap.

**Runs.** A part is a chain of runs until the row is full:

1. 3 bits: k.
2. The count: go on up to the first 1 bit. With z zero bits before it, i = z + 1 more bits follow as a number. The count is that number plus 2^i − 1, so at least 1.
3. If k is 0, the run is as many zeroes. Otherwise as many values of k + 1 bits follow.

**Differences.** The first value of a part is the byte itself. Every other value a changes the finished byte p to its left. Let q be p if p is below 128, otherwise 255 − p. Then:

- If a is above 2 × q, v is a.
- Otherwise, if a is odd, v is q + (a + 1) / 2.
- Otherwise v is q − a / 2.

The new byte is v if p is below 128, otherwise 255 − v. So small values of a stand for small steps up and down.

**Opacity.** After the last row of a 24-bit picture, at the next whole byte, a byte 1 can follow. Then comes a second header of 13 bytes, with the same size and 8 bits, and one more picture. It is packed in the same way and holds the opacity with all bits turned over.

## Open questions and notes

- GARbro shows pictures with 8 bits as greys.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageTPGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Types/ImageTPGF.cs)
- [GARbro, `ArcARC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Types/ArcARC.cs)
