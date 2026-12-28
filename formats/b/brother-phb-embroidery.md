---
id: brother-phb-embroidery
name: "Brother PHB embroidery"
also_known_as: ["PHB", "Brother ULT"]
kinds: ["vector"]
extensions: ["phb"]
mime_types: []
platforms: []
developers: ["Brother"]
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

# Brother PHB embroidery

A pattern for a Brother embroidery machine: the colours of the threads, by number, and stitches in Brother's PEC code.

## How to recognise it

pyembroidery notes that the file should start with `#PHB0003`.

## Versions and variants

Brother's `.phc` goes with it: Embird calls both "Brother ULT". pyembroidery has a separate reader for it, and its header is different. See [Brother PHC embroidery](../b/brother-phc-embroidery.md).

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Brother. The source of two readers is used here:

- [pyembroidery: `PhbReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PhbReader.py) and [`PecReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PecReader.py)
- [libembroidery: `format-phb.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-phb.c)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the ending and the maker. It has several versions of Brother's PE-DESIGN, such as [10.21](https://archive.org/details/pe-design-10.21), but no source says that the program reads or writes `.phb`.

## Related formats

- [Brother / Embrid PES](../b/brother-embrid-pes.md): Brother's main format, with the same stitch code

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `#PHB0003` |
| 84 | 4 | length of the first part |
| 113 | 2 | number of colours |
| 115 | 1 each | colours, as numbers in Brother's list of threads |

The place of the stitches has to be worked out in steps:

1. Start at 82 and add the length from byte 84.
2. Read 4 bytes there; add their value and 2 more.
3. Read 4 bytes there; add their value and 14 more.
4. Here is one byte with the number of colours again. After it come that many bytes, and 21 bytes more. Then the stitches start.

What the parts passed over hold isn't known. The colours count from 1 to 64 in the list of threads that all PEC files share.

The stitches are in PEC code. Each has a horizontal and a vertical move, in tenths of a millimetre; down is positive:

| Bytes | Meaning |
|---|---|
| top bit clear | a move in one byte: 7 bits, signed |
| top bit set | a move in two bytes, high byte first: the lowest 12 bits, signed. `10` in the first byte is a move without a stitch, `20` a move with a cut |
| `FE B0` and one byte | change of thread |
| `FF 00` | end |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `PhbReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PhbReader.py)
- [`PecReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PecReader.py)
- [libembroidery: `format-phb.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-phb.c)
