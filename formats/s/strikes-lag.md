---
id: strikes-lag
name: "Strikes LAG picture"
also_known_as: []
kinds: ["raster"]
extensions: ["lag"]
mime_types: []
platforms: ["Windows"]
developers: ["Strikes"]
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

# Strikes LAG picture

A packed picture from games of the Japanese maker Strikes. Unlike most formats from Windows games, it has the high byte of each number first.

## How to recognise it

The file starts with the bytes 01 10 `LA`.

## Versions and variants

The header can describe pictures with a palette and other depths, but the one open reader handles only 24-bit colours, with or without alpha.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows 24-bit pictures, with or without alpha |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageLAG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Strikes/ImageLAG.cs): header, rows and run packing
- [GARbro, `ArcPCK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Strikes/ArcPCK.cs): the LZSS packing

## Samples

None recorded yet.

## Original software

Not found. Archive.org has nothing under the maker's name or the titles of its games. The maker's site refuses automated readers, so it wasn't read.

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 01 10 4C 41 |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 2 | bytes per row after unpacking |
| 0x0A | 1 | lower 5 bits: bits per pixel; 0x20: has alpha; 0x80: has a palette |
| 0x0B | 9 | not known |
| 0x14 | 4 | length of the last chunk after unpacking |
| 0x18 | 2 | number of full chunks, before the last one |
| 0x1A | 6 | not known |
| 0x20 | | with a palette: 256 colours of 3 bytes (blue, green, red). Then the chunks |

A chunk starts with its length in 4 bytes. If the highest bit is set, the rest of the chunk is packed with zlib. All chunks except the last have 65,536 bytes after unpacking. Put together, they hold the rows, with the top row first.

A row starts with its length in 3 bytes and a byte with flags. Undo the steps in this order:

1. Flag 4: LZSS, as described below.
2. Flag 2: runs, as described below.
3. Flag 1: differences. Add to each byte the byte before it, across the whole row.

The row then holds the red values of all pixels, then green, then blue, then alpha if there is any.

LZSS: LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

Runs: a byte gives the kind in its upper 2 bits and the number of values minus 1 in the lower 6.

| Kind | Values |
|---|---|
| 0 | signed 2-bit numbers |
| 1 | signed 4-bit numbers |
| 2 | signed 6-bit numbers, across the bytes |
| 3 | plain bytes |

In kinds 0 to 2 the highest bits of a byte come first, and each run ends on a full byte.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageLAG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Strikes/ImageLAG.cs)
- [GARbro, `ArcPCK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Strikes/ArcPCK.cs)
