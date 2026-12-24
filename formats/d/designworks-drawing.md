---
id: designworks-drawing
name: "DesignWorks drawing"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: ["New Horizons Software"]
first_released: "~1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["designWorks"]
opened_by: "open tool"
status: researched
needs: []
---

# DesignWorks drawing

The drawing file of DesignWorks, a structured drawing program for the Amiga by New Horizons Software. It is an [IFF](https://fileformats.archiveteam.org/wiki/IFF) file of form type `DRAW` that holds lines, shapes, text and bitmaps in layers. The program's source code, with the format's header file, has since been published.

## How to recognise it

Files begin with `FORM`, a 4-byte size, and `DRAW`.

Names other tools give it: `DesignWorks drawing`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | copyright 1990 | the layout below | [DRAW.h](https://gitlab.com/amigasourcecodepreservation/designworks/-/blob/3e4e89efa618d53dad5d7a18ca328032be86cf9e/v1.0/iff/DRAW.h) |
| 2.0 | after 1994 | a longer header file; differences not compared | [DRAW.h](https://gitlab.com/amigasourcecodepreservation/designworks/-/blob/3e4e89efa618d53dad5d7a18ca328032be86cf9e/v2.0_WIP/include/IFF/DRAW.h) |

## What opens it

| Program | What it does |
|---|---|
| DesignWorks (Amiga) | original program: reads and writes; source published under the GPL |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

No stand-alone reader was found.

## Documentation

- [DRAW.h](https://gitlab.com/amigasourcecodepreservation/designworks/-/blob/3e4e89efa618d53dad5d7a18ca328032be86cf9e/v1.0/iff/DRAW.h): New Horizons' own definition of the format, free to use in any program
- [DesignWorks source and manuals](https://gitlab.com/amigasourcecodepreservation/designworks)

## Samples

- [dexvert samples: designWorks](https://sembiance.com/fileFormatSamples/image/designWorks/)
- 10 on DiscMaster

## Original software

- [DesignWorks 2.0](https://aminet.net/package/gfx/edit/DesignWorks20) on Aminet
- [Source code for 1.0 and 2.0](https://aminet.net/package/gfx/edit/designworks_src) on Aminet

## Related formats

- [ILBM](../i/ilbm.md): another IFF format
- [GST ART](../g/gst-art.md): the format of GST's DesignWorks for Windows, an unrelated program with the same name

## Technical specification

Big-endian IFF. Chunks, from DRAW.h:

| Chunk | Contents |
|---|---|
| `FONT` | font number and name, one chunk per font |
| `PATS` | fill patterns, 8 by 8 colours each |
| `PREC` | printer settings, 120 bytes |
| `DOC ` | document size (up to 8,000 by 7,200 pixels) and ruler origin |
| `LAYR` | starts a layer; objects that follow belong to it |
| `GRP `, `EGRP` | start and end of a group; groups can be nested |
| `LINE`, `RECT`, `OVAL`, `POLY` | shapes, with pen colour and size, fill pattern, frame and rotation; polygons can be closed or smooth and can hold several paths |
| `STXT` | text with font, size, style, alignment and frame |
| `BMAP` | bitmap of 16-bit pixels, plain or packed in runs of words |

`BMAP` starts with 36 bytes: flags (4 bytes), bitmap flags (2), unused (4), frame (left, top, right, bottom; 16), rotation in degrees clockwise (4), packing (1; 0 none, 1 runs), unused (1), width and height in pixels (2 each). Then come the pixels, row by row. In runs of words, a signed 16-bit number n of 0 or more is followed by n + 1 plain pixels. If n is negative, the next pixel is repeated 1 − n times. Each row is packed by itself ([Load.c](https://gitlab.com/amigasourcecodepreservation/designworks/-/blob/3e4e89efa618d53dad5d7a18ca328032be86cf9e/v1.0/src/Load.c)).

Colours have 4 bits each for red, green and blue, in the lower 12 bits of the word. Positions are fixed-point numbers; polygon points are relative to the object's frame.

## Open questions and notes

GST's Designworks for Windows (1992) is another program. 1990 is the copyright year in DRAW.h; the program's own release year was not confirmed.

## Sources

- [dexvert: `src/format/image/designWorks.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/designWorks.js)
- Date: copyright line in [DRAW.h](https://gitlab.com/amigasourcecodepreservation/designworks/-/blob/3e4e89efa618d53dad5d7a18ca328032be86cf9e/v1.0/iff/DRAW.h)
- [Aminet: designworks_src.readme](https://aminet.net/gfx/edit/designworks_src.readme) (history)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DesignWorks drawing)
