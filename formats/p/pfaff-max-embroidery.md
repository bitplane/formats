---
id: pfaff-max-embroidery
name: "Pfaff MAX embroidery"
also_known_as: ["MAX"]
kinds: ["vector"]
extensions: ["max"]
mime_types: []
platforms: []
developers: ["Pfaff"]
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

# Pfaff MAX embroidery

A pattern for a Pfaff embroidery machine, with 8 bytes for each stitch.

## How to recognise it

Files made by libembroidery begin with `56 43 53 4D FC 03 00 00` (`VCSM` in text) and have the text `1378` at byte 108. Its source has these bytes as a block taken over whole, so real files probably begin the same way. The readers don't check them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads and writes |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Pfaff. The source of two readers is used here:

- [pyembroidery: `MaxReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/MaxReader.py)
- [libembroidery: `format-max.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-max.c)

## Samples

None recorded yet.

## Original software

- [PC-Designer 3.0a](https://archive.org/details/pfaff-pc-designer-software-3.0a) (Pfaff, 1994, DOS)
- [PC-Designer 2.2](https://archive.org/details/pfaff_pc_designer_2.2) (Pfaff, 1998, Windows)
- [Pfaff demo CD](https://archive.org/details/PFAFF_DEMO_CD) (VSM Group, 2003)

These are Pfaff's own programs of the time. Whether they have files of this kind isn't known.

## Related formats

- [Pfaff PC-Designer embroidery](../p/pfaff-pc-designer-embroidery.md) and [Pfaff KSM embroidery](../p/pfaff-ksm-embroidery.md): other Pfaff files

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 213 | header; the writer has a fixed block here that includes the name of a thread, "Madeira Rayon 40" |
| 213 | 4 | number of stitches |
| 217 | 8 each | stitch records |

| Byte of a record | Size | Meaning |
|---|---|---|
| 0 | 3 | horizontal position, signed |
| 3 | 1 | not known |
| 4 | 3 | vertical position, signed |
| 7 | 1 | not known |

These are positions, not moves from the last stitch. Down is positive. libembroidery takes them as tenths of a millimetre; pyembroidery multiplies them by 1.235 first. All records are stitches for both readers, so where the thread is changed or cut isn't known.

## Open questions and notes

- The size of a step differs between the readers, and no reason is given for the 1.235.
- libembroidery's writer doesn't fit its reader: it leaves out the number of stitches and puts the unknown byte in front of each position. Its reader also gets negative positions wrong by 2 steps. Both look like slips.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `MaxReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/MaxReader.py)
- [libembroidery: `format-max.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-max.c)
