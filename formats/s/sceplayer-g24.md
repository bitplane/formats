---
id: sceplayer-g24
name: "Sceplayer G24A and G2408 picture"
also_known_as: ["G24A", "G2408A", "G2408B"]
kinds: ["raster"]
extensions: ["g24a", "g2408a", "g2408b"]
mime_types: []
platforms: ["Windows"]
developers: ["Sceplayer"]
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

# Sceplayer G24A and G2408 picture

Pictures with 24 or 8 bits per pixel from Windows visual novels made with the Sceplayer engine.

## How to recognise it

The file starts with `g24a`, `g2408a` or `g2408b`.

## Versions and variants

| First bytes | Bits per pixel | Pixels are |
|---|---|---|
| `g24a` | 24 | differences to the pixel before |
| `g2408a` | 8 | differences to the byte after |
| `g2408b` | 8 | plain |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageG24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Sceplay/ImageG24.cs): all three kinds and both packings

## Samples

None recorded yet.

## Original software

Not found. No game with this engine is named by GARbro, and the titles on archive.org gave nothing for the name.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset in G24A | Offset in G2408 | Meaning |
|---|---|---|
| 0x00 | 0x00 | name of the kind |
| 0x08 | 0x0C | width |
| 0x0C | 0x10 | height |
| 0x2C | 0x30 | packed part |

The other bytes of the header aren't known. The packed part has its own small header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `re` or `le`, then two zeroes |
| 4 | 4 | unpacked length |
| 8 | | data |

**Data after `le`.** LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Data after `re`.** Every byte but F0 hex stands for itself. F0 is followed by a number n:

- 0 or 1: one byte F0 (GARbro makes no difference between the two)
- 2: two bytes F0
- 3 or more: one more byte follows, and it is repeated n times

**Differences.** In G24A, go from the start to the end and add to each byte the same colour of the pixel before. The first pixel is plain. In G2408A, go from the end to the start and add to each byte the byte after it. The last byte is plain. In both kinds this goes on across the ends of rows. Sums are kept to 8 bits.

Pixels of 24 bits are blue, green, red. The bottom row comes first, without padding.

## Open questions and notes

- GARbro shows the pictures with 8 bits as greys.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageG24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Sceplay/ImageG24.cs)
