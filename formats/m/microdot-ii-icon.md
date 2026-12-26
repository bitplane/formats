---
id: microdot-ii-icon
name: "MicroDot-II icon"
also_known_as: ["IMG", "Microdot-2 icon"]
kinds: ["icon or cursor", "raster"]
extensions: ["img"]
mime_types: []
platforms: ["Amiga"]
developers: ["Oliver Wagner"]
first_released: "<=1999"
date_basis: "sourced limit: dates of the icons in version 1.4"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# MicroDot-II icon

Pictures for the buttons of MicroDot-II (also written Microdot-2), an Amiga program for mail and news by Oliver Wagner. They are ordinary [ILBM](../i/ilbm.md) pictures with an ending of their own.

## How to recognise it

An IFF file: `FORM` at the start and `ILBM` at offset 8, like any other ILBM picture. Only the ending `.img` and the place, the folder `Icons` of the program, set it apart. Many other formats have the ending `.img` too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| MicroDot-II (Amiga) | the program itself |
| Any program that reads [ILBM](../i/ilbm.md), such as deark or RECOIL | should read the file; not tested |
| Konvertor (Windows, closed) | reads the file, by its own list |

## Documentation

- [MicroDot-II 1.4](https://aminet.net/package/comm/news/md2_14) at Aminet: the guide `MicroDot.guide` in the package tells how to give a button its own picture
- The layout is that of [ILBM](../i/ilbm.md)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

- [MicroDot-II 1.4](https://aminet.net/package/comm/news/md2_14): 36 icons of 558 to 698 bytes in the folder `Icons` of the package, such as `addressbook.img`, `reply.img` and `mt_sound.img`

## Original software

- [MicroDot-II 1.4](https://aminet.net/package/comm/news/md2_14) (1999) at Aminet

## Related formats

- [Amiga Workbench icon](../a/amiga-workbench-icon.md): the usual icon of the Amiga, with the ending `.info`

## Technical specification

All 36 icons in the package are ILBM pictures with 3 bit planes (8 colours) and the usual packing of ILBM. Most are 36 x 28 or 36 x 27 pixels; the smallest is 34 x 26 and the largest 37 x 29. The chunks are `BMHD`, `CMAP`, `GRAB`, `CAMG` and `BODY`. Eight icons also have a note (`ANNO`) that they were written with Brilliance 2.0.

In the settings of the program, the user can give each button of the group list, the message list and the reader a picture, a name and a command in the script language ARexx. The guide doesn't say which kinds of picture are allowed.

## Open questions and notes

None recorded yet.

## Sources

- Date: the icons in [MicroDot-II 1.4](https://aminet.net/package/comm/news/md2_14) are dated 23 January 1999
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
