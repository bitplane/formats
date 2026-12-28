---
id: spip-ascii
name: "SPIP ASCII"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["asc"]
mime_types: []
platforms: ["Windows"]
developers: ["Image Metrology"]
first_released: "<=2001"
date_basis: "sourced limit: the user's guide of SPIP 2.2, copyright 1998-2001, lists the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# SPIP ASCII

Height pictures as text. Gwyddion named the format after SPIP, a program for such pictures, because the files tend to say that SPIP made them.

## How to recognise it

The first line is `# File Format = ASCII`. A line `# Created by` with the name of the program follows. The extension is `.asc`.

## Versions and variants

The same header is also used for a single curve. It then has `points` instead of the width and height, and a line that names the two axes.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [spip-asc.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spip-asc.c), Gwyddion's reader and writer, in a copy of its source on GitHub
- [User's and reference guide of SPIP 2.2](https://archive.org/details/manualzilla-id-6923583) (1998-2001), page 183: SPIP saves pictures and curves in this form, for use in other programs. The lines of the file are not described there

## Samples

None recorded yet.

## Original software

Not found. SPIP itself, by Image Metrology, is no longer sold. Its successor at Digital Surf, [MountainsSPIP](https://www.digitalsurf.com/spip-has-evolved-into-mountainsspip/), has a free trial, but whether it writes this text format is not known. No copy of SPIP itself was found on archive.org.

## Related formats

- [BCR-STM and BCRF](../b/bcr-stm.md): a binary format with similar names in the header

## Technical specification

From Gwyddion's source. No second reader was found.

**Header**: lines that start with `#`, a space, a name, `=` and a value. The line `# Start of Data:` ends it.

| Name | Contents |
|---|---|
| `x-pixels`, `y-pixels` | width and height in pixels |
| `x-length`, `y-length` | width and height of the area in nanometres |
| `x-offset`, `y-offset` | place of the area |
| `z-unit` | unit of the values |
| `Bit2nm` | factor that gives nanometres, if there is no `z-unit` |
| `voidpixels` | not 0 if some points have no value |

**Values** follow row by row, with tabs or spaces between them. If `voidpixels` is not 0, a second table of the same size follows with 0 for each point without a value.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [spip-asc.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spip-asc.c)
- [Digital Surf: SPIP has evolved into MountainsSPIP](https://www.digitalsurf.com/spip-has-evolved-into-mountainsspip/): maker and successor of SPIP
