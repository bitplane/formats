---
id: cmu-window-manager-bitmap
name: "CMU Window Manager bitmap"
also_known_as: ["ITC bitmap"]
kinds: ["raster"]
extensions: ["cmu"]
mime_types: []
platforms: []
developers: ["Carnegie Mellon University"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of <=1989"
registry_ids:
  just_solve: "CMU Window Manager bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# CMU Window Manager bitmap

Black and white pictures from the window system of the Andrew project at Carnegie Mellon University.

## How to recognise it

The files start `F1 00 40 BB`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm cmuwmtopbm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- <ftp://ftp.andrew.cmu.edu/pub/AUIS/auis-6.3/atk/raster/lib/> → oldrf.c

## Documentation

- [netpbm: `cmuwmtopbm`](https://netpbm.sourceforge.net/doc/cmuwmtopbm.html)
- [Netpbm: `cmuwmtopbm.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/cmuwmtopbm.c): the header and the rows, in an unofficial mirror of Netpbm

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CMU Andrew Toolkit image](../c/cmu-andrew-toolkit-image.md): another picture format from the same project

## Technical specification

From PNGCrushCS and the page of `cmuwmtopbm`. After the signature come the width and the height (4 bytes each) and the number of bits per pixel (2 bytes), which is 1. The numbers are big-endian, so the pixels start at byte 14. They follow without packing; a 0 is black and a 1 is white, and the highest bit is the leftmost pixel.

Each row fills whole bytes. Netpbm's writer sets the unused bits at the end of a row to 1. Its reader refuses every depth other than 1.

## Open questions and notes

None recorded yet.

## Sources

- Date: [netpbm: `cmuwmtopbm`](https://netpbm.sourceforge.net/doc/cmuwmtopbm.html) (15 April 1989)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CMU_Window_Manager_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 82
- [Netpbm: `cmuwmtopbm.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/cmuwmtopbm.c)
