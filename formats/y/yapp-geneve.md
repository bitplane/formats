---
id: yapp-geneve
name: "YAPP picture (Geneve 9640)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Geneve 9640", "TI-99/4A"]
developers: ["Alexander Hulpke"]
first_released: "<=1990"
date_basis: "sourced limit: a review of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# YAPP picture (Geneve 9640)

The picture of YAPP, a painting program by Alexander Hulpke for the Geneve 9640 and for TI-99/4A computers with an 80-column card. Asgard Software sold it. It follows the layout of MyArt, but can also hold pictures with 424 lines.

## How to recognise it

There is no fixed signature. In byte 1 the bits 1, 3, 4 and 5 are set and bit 0 is clear (bit 0 is the lowest).

## Versions and variants

No versions of the file are recorded. The program had a version 1.1 by May 1991 and 1.20 by 1992.

## What opens it

| Program | What it does |
|---|---|
| YAPP | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats): byte 1 and the order of the lines
- [A newsletter of a users' group, June 1992](https://archive.org/details/chicago9206): says that YAPP loads GIF files, MyArt pictures and its own, and that a second program brings in TI Artist pictures
- [Programbiten 1992, number 2](https://archive.org/details/programbiten-1992-nr-2): Alexander Hulpke on the curves in version 1.20

## Samples

None recorded yet.

## Original software

- `yapp055.ark` in the [MDOS folder of the WHTech archive](http://ftp.whtech.com/Geneve/mdos/), by its name an early version

It was not opened for this page.

## Related formats

- [MyArt picture (Geneve 9640)](../m/myart-geneve.md): the layout it follows
- [FRACTALS! picture (Geneve 9640)](../f/fractals-geneve.md): a relative with a second kind of run

## Technical specification

The file is laid out like a [MyArt picture](../m/myart-geneve.md): background colour, mode byte, 16 colours in graphics 6, and runs. Byte 1:

| Bit | Meaning |
|---|---|
| 7 | 0 for an interlaced picture with 424 lines, 1 for 212 lines |
| 6 | should be 1; 0 means that the picture was stored in the wrong mode to save space |
| 3 to 5 | always 1 |
| 2 | 1 for graphics 7, 0 for graphics 6 |
| 1 | always 1 |
| 0 | always 0 |

An interlaced picture has its lines in the order of the screen, not as two halves.

## Open questions and notes

- One search of public code found no open reader.

## Sources

- Date: [Programbiten 1992, number 2](https://archive.org/details/programbiten-1992-nr-2), which lists a review of YAPP in Micropendium of December 1990
- [A newsletter of May 1991](https://archive.org/details/midsouth9105) on version 1.1, the seller and the computers
- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats)
- [Wikipedia: Geneve 9640](https://en.wikipedia.org/wiki/Geneve_9640): the computer, which came out in 1987
