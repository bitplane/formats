---
id: dsz-embroidery
name: "DSZ embroidery"
also_known_as: ["DSZ", "Tajima DSZ", "Fortron DSZ"]
kinds: ["vector"]
extensions: ["dsz"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: the oldest list found that names it"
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

# DSZ embroidery

Stitch data for embroidery machines, with one byte for each direction and one for the command. Embird lists it as "Tajima, Fortron stitch data".

## How to recognise it

pyembroidery reads the header as that of a Tajima `.dst` file: lines of text such as `LA:` (name) and `ST:` (number of stitches) in the first 512 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from a maker. The source of two readers is used here:

- [pyembroidery: `DszReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DszReader.py) and, for the header, [`DstReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DstReader.py)
- [libembroidery: `format-dsz.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-dsz.c)

## Samples

None recorded yet.

## Original software

The program or machine that first wrote these files was not found. [Embird 7.20](https://archive.org/details/tucows_250854_Embird_Plus) (Windows, 2002) is a later program by another maker. It was not opened for this page.

## Related formats

- [Tajima DST embroidery](../t/tajima-dst-embroidery.md): has the same header, but packs a stitch in another way
- [Fortron FXY embroidery](../f/fortron-fxy-embroidery.md): the same kind of record after a shorter header

## Technical specification

The header is 512 bytes, as in a `.dst` file. The stitches follow, 3 bytes each, to the end of the file:

| Byte | Meaning |
|---|---|
| 0 | vertical move, 0 to 255 |
| 1 | horizontal move, 0 to 255 |
| 2 | command |

Moves are in tenths of a millimetre, up and to the right. With bit 6 (`40`) of the command the horizontal move goes to the left, and with bit 5 (`20`) the vertical one goes down.

| Command | pyembroidery | libembroidery |
|---|---|---|
| lowest bits all 0 | stitch (lowest 5 bits) | stitch |
| lowest 5 bits are 1 | move without a stitch | cut |
| `82` | stop | stop |
| `83` to `9A` | change to needle (command - `83`) / 2, rounded down | stop, if any of bits 1 to 3 is set; end, if bit 4 is set |
| `9B` | cut the thread | end |
| anything else | end | |

libembroidery looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".DSZ (ZSK)")
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `DszReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DszReader.py)
- [`DstReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DstReader.py)
- [libembroidery: `format-dsz.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-dsz.c)
