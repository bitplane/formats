---
id: img-software-set
name: "Img Software Set"
also_known_as: []
kinds: ["raster"]
extensions: ["p", "a", "r", "g", "b"]
mime_types: []
platforms: ["Unix"]
developers: ["Paul Raveling", "USC Information Sciences Institute"]
first_released: "<=1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Img Software Set"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Img Software Set

Img Software Set is an image processing toolkit developed by Paul Raveling. It has a native image format, which often uses multiple files per image.

- .p: picture with a palette
- .a: size and other attributes of a 24-bit picture
- .r, .g, .b: its red, green and blue values

Image files may be [compressed](https://fileformats.archiveteam.org/wiki/compress), and have an extra .Z extension.

It seems that this software, or an earlier manifestation of it, was also called the Img-whatnot toolkit. We have not been able to confirm or explain this name.

## How to recognise it

A picture with a palette starts with the four characters `SCMI` and a version of four characters, `   1` (three spaces and a one). The four files of a 24-bit picture have no signature. Any file may be packed with the Unix program compress and then ends in `.Z`.

## Versions and variants

The specification describes one version of the file, numbered 1. Versions 1.2 and 1.3 of the toolkit are known; 1.3 is from 15 June 1990.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `imgtoppm` | decodes the picture |
| XnView | named in its format list, depth unknown |
| Img Software Set | the original toolkit |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Img image file formats](http://cd.textfiles.com/graphics16000/FORMATS/IMGFILES/IMGFILES.SPC): the author's specification of both kinds
- [README of the Img Software Set 1.3, June 1990](https://ftp5.gwdg.de/pub/x11/x.org/R5contrib/img_1.3.README): the programs of the toolkit
- [Netpbm: imgtoppm](https://netpbm.sourceforge.net/doc/imgtoppm.html)
- [Netpbm, `imgtoppm.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/ppm/imgtoppm.c): a separate reader for pictures with a palette (copy of the source on GitHub)

## Samples

None recorded yet.

## Original software

- [Img Software Set 1.3, `img_1.3.tar.Z`](https://ftp5.gwdg.de/pub/x11/x.org/R5contrib/): source code, in the contributed software of X11 Release 5
- Img Software Set 1.2, once at MIT; the address was not checked
- [Img Software Set, Version 1.3](https://discmaster.textfiles.com/browse/29292/2014.06.x.org.tar/x.org/R5contrib/img_1.3.tar.Z) on DiscMaster, from the ArchiveTeam wiki; not checked

## Related formats

None recorded yet.

## Technical specification

**Picture with a palette.** After the 8 bytes of signature and version come three sections. Each has a header of 10 bytes: two letters, and the length of the data as 8 characters of text.

| Section | Data |
|---|---|
| `AT` | width, height and number of colours, 4 characters each; the rest is free text for the program that made the picture |
| `CM` | the palette, 3 bytes for each colour: red, green, blue |
| `PD` | one byte per pixel, the number of a colour; rows from top to bottom, no filling |

The numbers are written as by `%4d` and `%8d` in C, so with spaces in front. The free text can hold, for example, the place on a map: `GDA 1 222.21 (-114.5 54.8) (17.2 84.0)` names the program, the version of its text, the scale in pixels per radian of longitude, and the longitude and latitude of the lower left and upper right corner. Other section names are allowed.

**24-bit picture.** Four files with the same name:

- `.a`: what the `AT` section holds, without a section header; the number of colours has no meaning
- `.r`, `.g`, `.b`: one byte per pixel for red, green and blue

Each of the four can be packed with compress by itself.

## Open questions and notes

- The drawing in the specification's section on pixel data shows the letters `CM`. Its list of sections and its example both have `PD`.
- Netpbm's program reads only the kind with a palette. It takes any order of the sections as long as `AT` comes first, and doesn't check the signature.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Img_Software_Set>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Img_Software_Set), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html), line 289
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 211
- [Netpbm: imgtoppm](https://netpbm.sourceforge.net/doc/imgtoppm.html)
- [Img image file formats](http://cd.textfiles.com/graphics16000/FORMATS/IMGFILES/IMGFILES.SPC)
- [README of the Img Software Set 1.3](https://ftp5.gwdg.de/pub/x11/x.org/R5contrib/img_1.3.README)
- [Netpbm, `imgtoppm.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/ppm/imgtoppm.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Img Software Set bitmap)
