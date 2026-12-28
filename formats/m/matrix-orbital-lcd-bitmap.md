---
id: matrix-orbital-lcd-bitmap
name: "Matrix Orbital LCD bitmap"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Matrix Orbital"]
first_released: "<=2003"
date_basis: "sourced; the year Netpbm began to write it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples"]
---

# Matrix Orbital LCD bitmap

A small black-and-white picture for the LCD displays of Matrix Orbital. It is sent to the display over a serial cable.

## How to recognise it

There is no signature and no usual extension. The first two bytes are the width and height, and the length of the file must fit them.

## Versions and variants

None recorded yet.

## What opens it

No reader was found.

| Program | What it does |
|---|---|
| [Netpbm `pbmtomatrixorbital`](https://netpbm.sourceforge.net/doc/pbmtomatrixorbital.html) | writes only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Matrix Orbital GLK12232-25-WBL, user manual](https://archive.org/details/manualzilla-id-5902601), section 6.5: a bitmap file for the display has 2 bytes `FF FF` as a placeholder, then the width, the height and the pixels, ordered from top to bottom. The rest agrees with Netpbm's file, which leaves out the placeholder
- [Matrix Orbital GLK24064-25, technical manual](https://archive.org/details/manualzilla-id-7009590): this larger display takes the pixels row by row instead
- [Manual of Netpbm's `pbmtomatrixorbital`](https://netpbm.sourceforge.net/doc/pbmtomatrixorbital.html)

## Samples

None recorded yet.

## Original software

- [Netpbm](https://netpbm.sourceforge.net/doc/pbmtomatrixorbital.html): writes the format, since version 10.18 of September 2003. It replaced a Perl program by Joseph Sheedy with the same name.

## Related formats

None recorded yet.

## Technical specification

From Netpbm's source. One byte for the width, one for the height, then the pixels column by column. Each byte holds eight pixels, and the lowest bit is the top one. Every column starts with a new byte. The largest size is 255×255.

## Open questions and notes

- writer source (netpbm pbmtomatrixorbital.c) shows the layout

## Sources

- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- Date: [manual of `pbmtomatrixorbital`](https://netpbm.sourceforge.net/doc/pbmtomatrixorbital.html)
- [Netpbm: `pbmtomatrixorbital.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtomatrixorbital.c)
- [Matrix Orbital GLK12232-25-WBL, user manual](https://archive.org/details/manualzilla-id-5902601)
- [Matrix Orbital GLK24064-25, technical manual](https://archive.org/details/manualzilla-id-7009590)
