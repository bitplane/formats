---
id: cadath-kgf
name: "Cadath KGF"
also_known_as: []
kinds: ["raster"]
extensions: ["kgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Cadath"]
first_released: "<=2003"
date_basis: "sourced limit: the year of [DA Pantsu!!](https://archive.org/details/da-pantsu), a game of this maker"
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

# Cadath KGF

Pictures with 24 or 32 bits a pixel from visual novels by the Japanese maker Cadath. There are six ways to store them, from plain pixels to packing with two levels of flags.

## How to recognise it

Starts with `KGF` and a zero byte.

## Versions and variants

| Mode | Storage |
|---|---|
| 0 | plain pixels |
| 1 | plain, one channel after another |
| 2 | runs, one channel after another |
| 3 | blocks without zeroes |
| 4 | the same, one channel after another |
| 5 | the same as 4 with larger blocks, and differences to the row above |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all six modes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cadath/ImageKGF.cs): a reader for the whole format. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

- [DA Pantsu!!](https://archive.org/details/da-pantsu), Cadath, January 2003, two discs, for Windows, a visual novel for adults. GARbro's list names it as a game with pictures of this maker

It was not opened for this page.

## Related formats

- [Cadath CGF](../c/cadath-cgf.md): the other picture format of this maker

## Technical specification

Numbers are little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | `KGF`, 0 |
| 4 | width |
| 8 | height |
| 12 | bits a pixel: 24 or 32 |
| 16 | mode |
| 28 | data in modes 0 to 2 |
| 36 | size of the packed data in modes 3 to 5 |
| 40 | data in modes 3 to 5 |

The meaning of the other fields isn't known. Pixels are blue, green, red and alpha. "One channel after another" means all blue bytes, then all green ones, and so on.

**Mode 2** has three numbers first: how many flags there are, how many bytes they fill and how many bytes of data follow them. Flags are read from the lowest bit. A 0 stands for one plain byte. A 1 stands for a byte and a second one, the count less 3.

**Modes 3 to 5** are cut into blocks of 256 bytes, or 512 in mode 5. A block has two levels:

1. Flags for the mask: one bit for each byte of the mask. The mask itself has an eighth of the block's size, so these flags take 4 or 8 bytes.
2. The mask: one bit for each byte of the block.

On both levels a flag of 1 stands for a zero byte, and a flag of 0 for a byte that is in the file. Flags are read from the lowest bit. Each byte is then joined by XOR with the byte before it. This goes on from block to block, for mask and data on their own.

Mode 5 at last joins each row by XOR with the row above.

## Open questions and notes

None recorded yet.

## Sources

- Date: the year of [DA Pantsu!!](https://archive.org/details/da-pantsu), a game of this maker
- [GARbro, `ImageKGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cadath/ImageKGF.cs)
