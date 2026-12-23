---
id: pcl-xl-raster
name: "PCL XL raster"
also_known_as: []
kinds: ["raster"]
extensions: ["pxl"]
mime_types: []
platforms: []
developers: ["Hewlett-Packard"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PCL XL raster

PCL XL, later called PCL 6 Enhanced, is a Hewlett-Packard page language from the mid-1990s. It is binary, unlike the older Escape-sequence PCL. Pictures are one kind of object on a page.

## How to recognise it

From TrID: files begin with `1B` and `%-12345X@PJL`, and contain the text `PCLXL`.

## Versions and variants

| Class | Date | Source |
|---|---|---|
| 1.1 | 13 December 1995 | [Feature Reference, revision p1.8](https://pic.hallikainen.org/techref/printer/PCL6/xl_ref20r18.pdf) |
| 2.0 | drafted from May 1996; this revision is dated 6 January 1998 | same |

A class 3.0 also exists ([Wikipedia](https://en.wikipedia.org/wiki/Printer_Command_Language)); its document was not opened.

## What opens it

| Program | What it does |
|---|---|
| GhostPCL (open source) | decodes the picture: "an interpreter for PCL and PXL files" |
| netpbm pnmtopclxl | writes only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://netpbm.sourceforge.net/doc/directory.html>
- [PCL XL Feature Reference, Protocol Class 2.0](https://pic.hallikainen.org/techref/printer/PCL6/xl_ref20r18.pdf), Hewlett-Packard, 1998

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCL](../p/pcl-raster-printer-command-language.md): the older language

## Technical specification

A stream of operators, each with attributes in front. Pictures are sent as blocks of rows. In class 2.0 a block can be plain, run-length coded or JPEG. Image data always has the high byte first; for some other data the file says which order it uses.

## Open questions and notes

None recorded yet.

## Sources

- Date: [PCL XL Feature Reference](https://pic.hallikainen.org/techref/printer/PCL6/xl_ref20r18.pdf), revision history: first release for Class 1.1 dated 13 December 1995
- <https://ghostscript.com/docs/9.54.0/WhatIsGS.htm>
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (HP Printer Command Language PCL6)
