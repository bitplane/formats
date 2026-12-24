---
id: lisp-machine-bitmap
name: "Lisp Machine Bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["lispm"]
mime_types: []
platforms: []
developers: ["Symbolics", "Texas Instruments"]
first_released: "~1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Lisp Machine Bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lispMachineBitmap"]
opened_by: "library"
status: researched
needs: ["date", "versions"]
---

# Lisp Machine Bitmap

A picture saved from the screen or memory of a Lisp Machine, a kind of workstation built to run the Lisp language. The `tv:write-bit-array-file` function on TI Explorer and Symbolics machines writes it.

## How to recognise it

Begins with `This is a BitMap file`.

Names other tools give it: `Lisp Machine bit-array-file`, `Lisp Machine bitmap`.

## Versions and variants

No versions were found. In what Netpbm calls "very old" files the byte for bits per pixel is 0, which means 1.

## What opens it

| Program | What it does |
|---|---|
| [Netpbm](https://netpbm.sourceforge.net/doc/lispmtopgm.html) | `lispmtopgm` reads it and `pgmtolispm` writes it |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) | opens it in Pillow by calling Netpbm |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [lispmtopgm manual](https://netpbm.sourceforge.net/doc/lispmtopgm.html), which describes the oddities of the format

## Samples

- [dexvert samples: lispMachineBitmap](https://sembiance.com/fileFormatSamples/image/lispMachineBitmap/)

## Original software

None recorded yet.

## Related formats

- [PGM](../p/pbm-pgm-ppm.md): what Netpbm turns it into

## Technical specification

From Netpbm's source; numbers are little-endian:

| Offset | Size | Field |
|---|---|---|
| 0 | 21 | `This is a BitMap file` |
| 21 | 2 | width |
| 23 | 2 | height |
| 25 | 2 | width rounded up to a multiple of 32 |
| 27 | 1 | bits per pixel |
| 28 | 9 | not used |

The pixels follow at 37, row by row, with the width from offset 25. They are in 4-byte numbers, low byte first, and the first pixel is in the lowest bits. All bits are inverted. A pixel takes 1, 2, 4, 8, 16 or 32 bits: a depth in between is stored in the next larger size. Colour pictures lose their colours, because the colour table is not in the file. Some files are a few bits too short because of a bug in the Lisp code.

## Open questions and notes

- Netpbm's converter is from 1990 to 1991, so the format is at least that old.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lisp_Machine_Bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/lispMachineBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/lispMachineBitmap.js)
- [Netpbm: `lispmtopgm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/stable/converter/pgm/lispmtopgm.c)
