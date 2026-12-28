---
id: zinc-interface-library-bitmap
name: "Zinc interface library bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["zinc"]
mime_types: []
platforms: []
developers: ["Zinc"]
first_released: "<=1990"
date_basis: "sourced limit: the netpbm manual page"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples"]
---

# Zinc interface library bitmap

A black and white picture written as a piece of C source code. It was made for programs that use the Zinc Interface Library, version 1.0.

## How to recognise it

A text file that starts with `USHORT`, a name and `[] = {`. The extension `.zinc` comes from PNGCrushCS.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes |
| netpbm pbmtozinc | writes; no reading |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [netpbm: `pbmtozinc`](https://netpbm.sourceforge.net/doc/pbmtozinc.html)

## Samples

None recorded yet.

## Original software

Version 1.0 was not found. [Zinc Application Framework 5, beta 3](https://archive.org/details/zaf_5b3) (1997) is a much later version of the library. It was not opened for this page.

## Related formats

- [XBM](../x/xbm.md): another picture format that is C source code

## Technical specification

The first two numbers are the width and the height. The pixels follow as numbers of four hex digits, each with 16 pixels. The highest bit is the leftmost pixel, and a set bit is black. From [netpbm: `pbmtozinc.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtozinc.c).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://netpbm.sourceforge.net/doc/pbmtozinc.html>
- <https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Zinc>
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [netpbm: `pbmtozinc.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtozinc.c)
