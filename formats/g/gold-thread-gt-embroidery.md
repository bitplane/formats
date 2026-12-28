---
id: gold-thread-gt-embroidery
name: "Gold Thread embroidery"
also_known_as: ["GT"]
kinds: ["vector"]
extensions: ["gt"]
mime_types: []
platforms: []
developers: ["Gold Thread"]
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

# Gold Thread embroidery

A pattern for a Gold Thread embroidery machine: a 512-byte header and 3 bytes for each stitch.

## How to recognise it

Nothing fixed is known in the header. The stitches start at byte 512.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found nothing from the maker. The source of two readers is used here:

- [pyembroidery: `GtReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/GtReader.py)
- [pyembroidery: `DszReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DszReader.py): the stitch code, which it shares with other formats
- [libembroidery: `format-gt.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-gt.c)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Gold Thread", with only books as result. No site of the maker is known.

## Related formats

- [Barudan DSB embroidery](../b/barudan-dsb-embroidery.md): also a 512-byte header, with other records
- ZSK's `.dsz` and Fortron's `.fxy` use the same stitch code in pyembroidery. They have no page yet.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 512 | header; both readers skip it, so the meaning is not known |
| 512 | 3 each | stitch records |

One record is the vertical move, the horizontal move and a control byte. Moves are 0 to 255 tenths of a millimetre and count from the last position. In pyembroidery, bit 6 of the control byte (`40`) makes the horizontal move negative and bit 5 (`20`) the vertical one, and the vertical axis is turned over.

| Control byte | Meaning in pyembroidery |
|---|---|
| lowest 5 bits 0 | stitch |
| lowest 5 bits 1 | move without a stitch |
| `82` | stop |
| `9B` | cut the thread |
| `83` to `9A` | use another needle; its number is half of (value − `83`), rounded down |
| any other | end |

libembroidery reads less: `91` is the end, bit 0 a cut and bit 1 a stop. It lets bit 5 turn the first move and bit 6 the second, as pyembroidery does. It looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `GtReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/GtReader.py)
- [pyembroidery: `DszReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DszReader.py)
- [libembroidery: `format-gt.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-gt.c)
