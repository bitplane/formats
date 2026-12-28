---
id: barudan-dsb-embroidery
name: "Barudan DSB embroidery"
also_known_as: ["Tajima (Barudan)"]
kinds: ["vector"]
extensions: ["dsb", "t03"]
mime_types: []
platforms: []
developers: ["Barudan"]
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

# Barudan DSB embroidery

A pattern for a Barudan embroidery machine in a file with the header of a [Tajima DST](../t/tajima-dst-embroidery.md). The stitches after it are in Barudan's own code.

## How to recognise it

A 512-byte header in text, as in a DST file, with lines such as `LA:` (name) and `ST:` (number of stitches). The stitch records behind it are the difference: they have the control byte first.

## Versions and variants

Wilcom's manual lists `.t03` as "Barudan (Wilcom DSB format)": the same stitch data, kept so that paper tapes could be made from it. Whether it has the header isn't said.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats, as Tajima and Barudan stitch data |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Barudan or Tajima. The source of two readers is used here:

- [pyembroidery: `DsbReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DsbReader.py)
- [libembroidery: `format-dsb.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-dsb.c)
- [Wilcom: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm): calls it Barudan in the Tajima machine format
- [Wilcom: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm): `.t03`

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Barudan and had only manuals. The web was searched for the maker's software as well. The [software page of Barudan America](https://www.barudanamerica.com/software/) has no download, and www.barudan.com did not answer.

## Related formats

- [Tajima DST embroidery](../t/tajima-dst-embroidery.md): the same header with other stitch records
- [Barudan U01 embroidery](../b/barudan-u01-embroidery.md): the same stitch records with another header

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 512 | header, the same as in a DST file: short lines of text, each with two letters, a colon and a value |
| 512 | 3 each | stitch records |

One record is a control byte, the vertical move and the horizontal move. Moves are 0 to 255 tenths of a millimetre and count from the last position. Bit 5 of the control byte (`20`) makes the horizontal move negative, bit 6 (`40`) the vertical one. pyembroidery turns the vertical axis over.

| Control byte | pyembroidery | libembroidery |
|---|---|---|
| lowest 5 bits 0 | stitch | stitch |
| lowest 5 bits 1 | move without a stitch | cut the thread |
| `E7` | cut the thread | stop |
| `E8` | stop | stitch |
| `E9` to `F7` | use needle 1 to 15 | cut or stop, by the lowest bits |
| `F8` | end | end |
| `87`, `91` | not known, so it ends the pattern | end |

libembroidery takes bit 0 as cut and bits 0 and 2 together as stop. It looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".DSB (Barudan)")
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `DsbReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DsbReader.py)
- [libembroidery: `format-dsb.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-dsb.c)
- [Wilcom: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [Wilcom: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm)
