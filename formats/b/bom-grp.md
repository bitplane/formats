---
id: bom-grp
name: "BOM GRP picture"
also_known_as: ["GRP", "RG"]
kinds: ["raster"]
extensions: ["grp"]
mime_types: []
platforms: ["Windows"]
developers: ["BOM"]
first_released: "<=2002"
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

# BOM GRP picture

A picture of the visual novel maker BOM, with 4 to 32 bits per pixel. It is packed twice: with runs, and then with LZHUF.

## How to recognise it

The file starts with `RG` and the bytes 00 01.

## Versions and variants

| Kind (offset 4) | Bits per pixel |
|---|---|
| 1 | 32 |
| 2 | 24 |
| 3 | 16 |
| 4 | 8 |
| 5 | 4 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it; kinds 4 and 5 only in grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Bom/ImageGRP.cs): header, runs and LZHUF

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker, without a result. The address of the maker's own site is not known.

## Related formats

- [Cherry Soft GRP picture](../c/cherry-soft-grp.md), [Herb Soft GRP picture](../h/herb-grp.md), [Leaf GRP, C16 and MSK picture](../l/leaf-grp-c16.md), [NeXAS GRP picture](../n/nexas-grp.md): other formats with this ending

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `RG`, 00, 01 |
| 0x04 | 1 | kind: bits per pixel, see the table above |
| 0x05 | 1 | not known |
| 0x06 | 1 | bit 7 is set in all files that GARbro accepts |
| 0x07 | 1 | not known |
| 0x08 | 2 | width |
| 0x0A | 2 | height |
| 0x0C | 12 | not known |
| 0x18 | 4 | length of a row in bytes |
| 0x1C | 6 | not known |
| 0x22 | 2 | where the data start |

The data start with 4 bytes. If the highest bit is set, the plain pixels follow. Otherwise the pixels are packed. The top row comes first. The colours are blue, green, red (and opacity with 32 bits); 16 bits per pixel are 5 bits each with blue in the lowest ones.

**First layer: LZHUF.** There are 318 symbols. 0 to 255 are plain bytes. A symbol s from 256 up is a copy of s − 253 bytes, so 3 to 64. The window has 4,096 bytes and starts with spaces (20 hex), except for its last 64 bytes, which are 0; writing starts at 0xFC0. After a copy symbol comes the distance with 12 bits. Distance 0 is the byte just before. All bits are read from the highest one of each byte.

- The upper 6 bits of the distance have a code of their own: 0 has 3 bits, 1 to 3 have 4 bits, 4 to 11 have 5, 12 to 23 have 6, 24 to 47 have 7, and 48 to 63 have 8. The codes are given out in rising order, starting with 000. The lower 6 bits follow as they are.
- The codes of the symbols change while reading (adaptive Huffman). All nodes stand in a list by weight. At the start the 318 symbols have the weight 1 and stand in order; then the nodes are joined two by two from the front, and each new node goes to the end. In a pair the bit 0 is the first node.
- After each symbol its weight and those of all nodes above it grow by 1. If a node is then heavier than the next one in the list, it changes places with the last node that is lighter than it, together with what hangs below.
- When the root has the weight 0x8000, all weights of symbols are halved and rounded up, and the tree is built again in the order of the weights.

**Second layer: runs.** A byte that differs from the one after it is plain. Two equal bytes in a row are the sign of a run. The length of the whole run follows, in groups of 7 bits, the lowest first; the highest bit of a byte says that another group follows. After a run, the next byte starts fresh.

## Open questions and notes

- GARbro has no palette for the kinds with 4 and 8 bits, and shows 4 bits as if they were 8.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageGRP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Bom/ImageGRP.cs)
