---
id: tail-cfp
name: "Tail CFP picture"
also_known_as: ["REB", "REB2"]
kinds: ["raster"]
extensions: ["cfp"]
mime_types: []
platforms: ["Windows"]
developers: ["Tail"]
first_released: ""
date_basis: "no source"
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

# Tail CFP picture

A picture whose colour planes are stored separately, from visual novels of the Japanese maker Tail. One kind also splits each byte into two halves. A newer kind adds transparency.

## How to recognise it

The file starts with `REB ` (with a space), `REB2`, or `BR` and two zero bytes.

## Versions and variants

| Signature | Contents |
|---|---|
| `REB `, `BR` 00 00 | 24-bit, each byte split into halves |
| `REB2` | 32-bit planes, with transparency |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCFP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Tail/ImageCFP.cs)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the maker Tail and for its games Kago no Tori, Koijibashi and Rimlet. The Web Archive has no copy of tail-soft.com.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. In all kinds the width is the 4-byte number at 0x14 and the height the one at 0x18. The bottom row comes first, and nothing is packed.

**24-bit kind.** The pixels are the last bytes of the file. Rows are stored with the width rounded up to an even number, so their length is that width × height × 3. The planes are blue, green, red. Each plane is in two parts: first the upper halves of all its values, then the lower halves. One byte holds the halves of two pixels, the first pixel in the low 4 bits.

**`REB2`.** The number at 0x10 is at least 0x36. The 4-byte number at 0x1C belongs to the place of the pixels: they start at 0x20 plus this number. If the file is too short for that, there is no such number and they start at 0x1C. Four planes follow with one byte per pixel: blue, green, red, alpha.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageCFP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Tail/ImageCFP.cs)
