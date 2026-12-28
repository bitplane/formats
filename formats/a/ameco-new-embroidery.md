---
id: ameco-new-embroidery
name: "Ameco NEW embroidery"
also_known_as: []
kinds: ["vector"]
extensions: ["new"]
mime_types: []
platforms: []
developers: ["Ameco"]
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

# Ameco NEW embroidery

A pattern for an Ameco embroidery machine: the number of stitches and then 3 bytes for each.

## How to recognise it

There is no signature. The first 2 bytes are the number of stitches, so the file should be about 3 times that number long, plus 2.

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

- [pyembroidery: `NewReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/NewReader.py)
- [libembroidery: `format-new.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-new.c)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Ameco together with embroidery. The address of the maker's site was not found. The site ameco.com belongs to another firm today.

## Related formats

- [Inbro embroidery](../i/inbro-inb-embroidery.md): similar records after a header

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of stitches, low byte first |
| 2 | 3 each | stitch records |

One record is the horizontal move, the vertical move and a control byte. Moves are 0 to 255 tenths of a millimetre and count from the last position. Bit 6 of the control byte (`40`) makes the horizontal move negative and bit 5 (`20`) the vertical one. pyembroidery turns the vertical axis over.

| Lowest 5 bits | pyembroidery | libembroidery |
|---|---|---|
| 0 | stitch | stitch |
| `11` | end | not known |
| bit 1 set | change of thread | stop, if the lowest 5 bits are 2 or 3 |
| bit 0 set | move without a stitch | move without a stitch |
| bit 4 set | nothing special | cut the thread |

libembroidery's author saw the control bytes `9B` and `91` and did not know what they mean. In pyembroidery's table `91` is the end and `9B` a change of thread. libembroidery looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `NewReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/NewReader.py)
- [libembroidery: `format-new.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-new.c)
