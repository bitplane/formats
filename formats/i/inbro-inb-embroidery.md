---
id: inbro-inb-embroidery
name: "Inbro embroidery"
also_known_as: ["INB"]
kinds: ["vector"]
extensions: ["inb"]
mime_types: []
platforms: []
developers: ["Inbro"]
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

# Inbro embroidery

A pattern for an Inbro embroidery machine: a header of 8 KB and 3 bytes for each stitch.

## How to recognise it

No signature is known. The stitches start at byte 8192.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found nothing from the maker. The source of two readers is used here:

- [libembroidery: `format-inb.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-inb.c): the header and the stitches
- [pyembroidery: `InbReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/InbReader.py): the stitches

## Samples

None recorded yet.

## Original software

Not found. The Internet Archive was searched for the maker's name.

## Related formats

- [Ameco NEW embroidery](../a/ameco-new-embroidery.md): similar records without a header

## Technical specification

Numbers have their low byte first. The header, as libembroidery reads it:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | text, a description |
| 8 | 1 | 0 |
| 9 | 2 | not known |
| 11 | 4 | number of stitches |
| 15 | 2 | width |
| 17 | 2 | height |
| 19 | 2 | number of colours |
| 21 | 4 | not known |
| 25 | 2 | width of a picture |
| 27 | 2 | height of a picture |
| 29 | 300 | not known |
| 329 | 2 | 0 |
| 331 | 8 | left, right, top and bottom, 2 bytes each |
| 339 | up to 8192 | not read |

The reader notes that this part can be blank. It works out the number of stitches from the length of the file.

From 8192 on there are 3-byte records: the horizontal move, the vertical move and a control byte. Moves are 0 to 255 tenths of a millimetre and count from the last position.

| Control byte | Meaning |
|---|---|
| bit 6 (`40`) | the horizontal move is negative |
| bit 5 (`20`) in pyembroidery, bit 4 (`10`) in libembroidery | the vertical move is negative |
| lowest 4 bits 0 | stitch |
| lowest 4 bits 1 | change of thread |
| lowest 4 bits 2 | move without a stitch in pyembroidery, cut the thread in libembroidery |
| `04` | end in pyembroidery; libembroidery reads on to the end of the file |

libembroidery looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

- The readers don't agree on the vertical move. In pyembroidery it goes up, and down if bit 5 is set. In libembroidery it goes down, and up if bit 4 is set. Both would be right if one of the two bits were always set.
- The header names the size of a picture. Neither reader says where the picture is.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [libembroidery: `format-inb.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-inb.c)
- [pyembroidery: `InbReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/InbReader.py)
