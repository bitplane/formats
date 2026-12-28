---
id: pfaff-ksm-embroidery
name: "Pfaff KSM embroidery"
also_known_as: ["KSM", "T09"]
kinds: ["vector"]
extensions: ["ksm"]
mime_types: []
platforms: []
developers: ["Pfaff"]
first_released: "<=1999"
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

# Pfaff KSM embroidery

A pattern for a Pfaff embroidery machine: a 512-byte header and 3 bytes for each stitch.

## How to recognise it

Nothing fixed is known in the header. The stitches start at byte 512.

## Versions and variants

Wilcom's manual calls [`.t09`](../w/wilcom-t09-embroidery.md) "Pfaff (Wilcom KSM format)". In libembroidery its records are the same in shape, but they start at byte 12 and have other control bits.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; what it writes does not follow the same layout |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Pfaff. The source of two readers is used here:

- [pyembroidery: `KsmReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/KsmReader.py)
- [libembroidery: `format-ksm.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-ksm.c)

## Samples

None recorded yet.

## Original software

- [PC-Designer 3.0a](https://archive.org/details/pfaff-pc-designer-software-3.0a) (Pfaff, 1994, DOS)
- [PC-Designer 2.2](https://archive.org/details/pfaff_pc_designer_2.2) (Pfaff, 1998, Windows)
- [Pfaff demo CD](https://archive.org/details/PFAFF_DEMO_CD) (VSM Group, 2003)

These are Pfaff's own programs of the time. Whether they have files of this kind isn't known.

## Related formats

- [Wilcom T09 embroidery](../w/wilcom-t09-embroidery.md)
- [Pfaff PC-Designer embroidery](../p/pfaff-pc-designer-embroidery.md) and [Pfaff MAX embroidery](../p/pfaff-max-embroidery.md): other Pfaff files

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 512 | header; both readers skip it, so the meaning is not known |
| 512 | 3 each | stitch records |

One record is the vertical move, the horizontal move and a control byte. Moves are 0 to 255 tenths of a millimetre and count from the last position. Bit 6 of the control byte (`40`) makes the horizontal move negative and bit 5 (`20`) the vertical one. pyembroidery turns the vertical axis over.

In pyembroidery, a record's move is made whatever the command is: as a stitch, or without one if the thread has just been cut. The lowest 5 bits are the command:

| Value | Meaning |
|---|---|
| 0 | only the move |
| `05` | stop |
| `07`, `13`, `1D` | cut the thread; the moves after it have no stitch |
| `08` | end; the whole byte is `88` |
| `0B` to `12` | use needle 1 to 8; the moves after it have no stitch |
| `17` to `19` | start to sew again |
| `1B` | comes before the end |
| any other | not known, so it ends the pattern |

libembroidery reads the control byte in another way: bit 3 set in two records in turn is a stop, and any other command a cut.

## Open questions and notes

- libembroidery's writer makes records with a 4-byte escape that neither reader looks for. The writer looks unfinished.

## Sources

- Date: <http://web.archive.org/web/20070622143700/http://www.achatina.de:80/sewing/help/exxxhelp/EXXXHELP.HTM> (help of the converter eXXXterminator 2.5, February 1999, has "KSM - Pfaff professional")
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [Wilcom EmbroideryStudio: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm)
- [pyembroidery: `KsmReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/KsmReader.py)
- [libembroidery: `format-ksm.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-ksm.c)
