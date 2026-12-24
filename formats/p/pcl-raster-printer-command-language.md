---
id: pcl-raster-printer-command-language
name: "PCL raster / Printer Command Language"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["pcl", "prn"]
mime_types: []
platforms: []
developers: ["Hewlett-Packard"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# PCL raster / Printer Command Language

PCL is the language Hewlett-Packard printers have used since 1984. A PCL file is a print job; pictures appear in it as raster graphics commands.

## How to recognise it

Many files begin with the printer reset, `1B 45` (Escape, E). Others begin with `1B` and `%-12345X`, which switches the printer language.

## Versions and variants

| Level | Date | What changed | Source |
|---|---|---|---|
| 1 | 1984 | ThinkJet; text and graphics up to 150 dpi | [Wikipedia](https://en.wikipedia.org/wiki/Printer_Command_Language) |
| 3 | 1984 | first LaserJet; bitmap fonts, 300 dpi | same |
| 4 | 1985 | LaserJet Plus; macros, larger graphics | same |
| 5 | March 1990 | LaserJet III; scalable fonts and HP-GL/2 vectors | same |
| 5e | October 1992 | LaserJet 4 | same |
| 5c | 1992 | colour | same |
| 6 | about 1995 | LaserJet 5; includes a separate language, see [PCL XL](../p/pcl-xl-raster.md) | same |

The Océ 9050, a wide printer with 400 dpi, gets PCL rows inside an [HP-GL/2](../h/hp-gl.md) plot: `ESC %1B`, `BPIN;`, `ESC %1A`, then the rows, and at the end `ESC %1B` and `PUSP0PG;`. By a note in Ghostscript's driver it knows compression 2 but not the commands that skip empty rows, so each empty row is sent as `ESC *bW`.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | writes; reads by calling an outside PCL program |
| XnView | NConvert lists it as "Page Control Language"; how much it reads is not stated |
| [Netpbm `pbmtolj`](https://netpbm.sourceforge.net/doc/pbmtolj.html) | writes black and white pictures for LaserJet printers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Printer_Command_Language>
- [PCL 5 Printer Language Technical Reference Manual](https://developers.hp.com/sites/default/files/PCL_5_Printer_Language_Technical_Reference_Manual.pdf), Hewlett-Packard; raster graphics are in chapter 15
- [Netpbm: `pbmtolj.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmtolj.c): a small writer of PCL pictures, in an unofficial mirror of Netpbm
- [gdevdjet.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevdjet.c): Ghostscript's PCL drivers, with the device `oce9050`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCL XL raster](../p/pcl-xl-raster.md): HP's later binary page language

## Technical specification

Commands are Escape sequences. For a picture, one command starts raster graphics and each row is then sent with its own transfer command. A row is a string of bits, one per dot. A separate command sets the compression: 0 is plain, 1 is run-length, 2 is the TIFF 4.0 kind, 3 sends only the bytes that differ from the row above, and 5 is adaptive.

A small picture file as `pbmtolj` writes it:

| Bytes | Meaning |
|---|---|
| `ESC E` | reset (optional) |
| `ESC &l`*n*`X`, `ESC &l0E` | number of copies; no top margin (both optional) |
| `ESC *t`*n*`R` | dots per inch; 75 if the user does not say |
| `ESC *r1A` | start of the picture |
| `ESC *b`*n*`M` | compression of the rows that follow: 0, 2 or 3 |
| `ESC *b`*n*`W` | one row, with *n* bytes after the `W`; `ESC *b0W` is an empty row |
| `ESC *b`*n*`Y` | go down *n* empty rows |
| `ESC *rB` | end of the picture |

In a row a 1 is black and the highest bit is the leftmost dot. White at the right end of a row can be left out. A row of kind 3 is made of groups. The first byte of a group holds the number of new bytes minus 1 in its three high bits, and in its five low bits the number of bytes to leave as they were in the row above. Then come the 1 to 8 new bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Printer_Command_Language>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 319
- <https://developers.hp.com/sites/default/files/PCL_5_Printer_Language_Technical_Reference_Manual.pdf>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (HP Printer Command Language)
- [ImageMagick: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in#L92)
- [Netpbm: `pbmtolj.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmtolj.c)
- [gdevdjet.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevdjet.c)
