---
id: zeiss-cslm
name: "Zeiss confocal microscope image (old)"
also_known_as: ["Zeiss CLSM"]
kinds: ["raster", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Zeiss"]
first_released: "<=1991"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# Zeiss confocal microscope image (old)

Pictures from the older laser scanning microscopes of Zeiss. The pixels come first and everything else stands in a block at the end, so a program can also read the file as raw pixels.

## How to recognise it

There is no signature. The length of the file is width × height + 1,024, and the width and the height stand in the last 1,024 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `zeisstopnm` | reads, and writes a grey or colour picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: `zeisstopnm.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/other/zeisstopnm.c), Oliver Trepte, 1993, in an unofficial mirror of Netpbm; it quotes a description by Keith Bartels, given to him by a Zeiss engineer by phone in 1991
- [Netpbm: manual of `zeisstopnm`](https://netpbm.sourceforge.net/doc/zeisstopnm.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Zeiss Axio CSM 700 LMS](../z/zeiss-axio-csm-lms.md): a much later Zeiss microscope format
- [LSM](../l/lsm.md): the format of Zeiss's later laser scanning microscopes

## Technical specification

**Pixels.** One byte for each pixel, in rows. The byte is an index into the three colour tables.

**The last 1,024 bytes:**

| Offset in the block | Size | Meaning |
|---|---|---|
| 0 | 256 | blue table |
| 256 | 256 | red table |
| 512 | 256 | green table |
| 768 | 8 | empty |
| 776 | 2 | width |
| 778 | 2 | height |
| 780 | 2 | horizontal position of the upper left pixel |
| 782 | 2 | vertical position of the upper left pixel |
| 784 | 16 | empty |
| 800 | 32 | text from the upper right corner of the picture, ASCII |
| 832 | 128 | text from the two bottom rows of the screen, ASCII |
| 960 | 64 | reserved |

The positions are 0 in pictures of 512×512 pixels. If all three tables count from 0 to 255, Netpbm writes a grey picture.

## Open questions and notes

- The description says that the width has its high byte first. The code reads the low byte first, for width and height, and refuses the file if they don't fit its length.
- The writer of the description thought that it was "probably not correct for the new scopes" of 1991.
- Bartels describes square pictures only. Netpbm takes any width and height.

## Sources

- [Netpbm: `zeisstopnm.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/other/zeisstopnm.c)
- [Netpbm: manual of `zeisstopnm`](https://netpbm.sourceforge.net/doc/zeisstopnm.html)
