---
id: kurumi-gra
name: "Kurumi GRA picture"
also_known_as: ["GRA/KURUMI"]
kinds: ["raster"]
extensions: ["gra"]
mime_types: []
platforms: ["Windows"]
developers: ["Kurumi"]
first_released: "<=2000"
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

# Kurumi GRA picture

A picture with 15 bits per pixel from the visual novel maker Kurumi. The whole file is scrambled in a fixed way.

## How to recognise it

The file starts with the bytes 97 A3 2F EE (hex).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Kurumi/ImageGRA.cs): the scrambling and the header

## Samples

None recorded yet.

## Original software

Not found: GARbro's source names the game 4m by Kurumi (2000). archive.org was searched for it. One web search didn't give the address of the maker's site.

## Related formats

- [Tiare GRA](../t/tiare-gra.md), [DataShow GRA](../d/datashow-gra.md), [M no Violet GRA picture](../m/m-no-violet-gra.md): other formats with this ending

## Technical specification

**Unscrambling.** Keep a number n of 32 bits that starts at 34567. For each byte of the file, from the first one on, take bits 8 to 15 of n away from the byte. Then set n to 5 × n − 1.

After that, all numbers have the low byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 16 |
| 0x04 | 8 | not known |
| 0x0C | 4 | x, y on the screen, 2 bytes each, signed |
| 0x10 | 4 | width, height, 2 bytes each |
| 0x14 | | pixels |

A pixel has 2 bytes: red in bits 0 to 4, green in 5 to 9, blue in 10 to 14. The top row comes first, without padding.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Kurumi/ImageGRA.cs)
