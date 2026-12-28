---
id: motif-uil-icon
name: "Motif UIL icon"
also_known_as: ["UIL"]
kinds: ["icon or cursor"]
extensions: ["uil"]
mime_types: []
platforms: ["Unix"]
developers: ["Open Software Foundation"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the oldest manual found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Motif UIL icon

An icon written as text in UIL, the language that describes windows and buttons for Motif, a toolkit for Unix programs.

## How to recognise it

It is plain text with the words `color_table` and `icon`. Files written by ImageMagick begin with `/* UIL */`. The extension is `.uil`.

## Versions and variants

None recorded yet.

## What opens it

No program was found that turns such a file into a picture.

| Program | What it does |
|---|---|
| [Motif's UIL compiler](https://github.com/fjardon/motif/tree/9f0120a4452380af91fe205434849b8a1ae884dc/clients/uil) (C) | builds the icon into a program |
| ImageMagick | writes only |
| [Netpbm `pamtouil`](https://netpbm.sourceforge.net/doc/pamtouil.html) | writes only |

## Documentation

- [UIL, manual page](https://manpages.debian.org/jessie/libmotif-dev/UIL.5.en.html) of Motif, with the functions `ICON` and `COLOR_TABLE`
- [OSF/Motif Programmer's Reference 1.0](https://ftp.mirrorservice.org/sites/www.bitsavers.org/pdf/openSoftwareFoundation/motif/OSF_Motif_Programmers_Reference_Rev_1.0_1990.pdf) of 1990 (PDF, not read)
- [ImageMagick's writer](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/uil.c)

## Samples

- any can be made with netpbm's pamtouil

## Original software

- [Netpbm](https://netpbm.sourceforge.net/) and [ImageMagick](https://imagemagick.org/): both write such files
- [Motif](https://github.com/fjardon/motif) in source code, free

## Related formats

- [XPM](../x/xpm.md): a similar text format for icons in C programs

## Technical specification

From the manual page and ImageMagick's source. The text has two parts:

- `color_table(...)` gives each colour a name and one or more characters. `background color` stands for transparent.
- `icon(color_table = ..., ...)` has one string per row of pixels, made of those characters. All rows are as long as the first one, and there are at most 999.

Without a colour table, a space is the background colour and `*` the foreground colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: [folder of Motif manuals](https://ftp.mirrorservice.org/sites/www.bitsavers.org/pdf/openSoftwareFoundation/motif/), whose oldest is of 1990
- [UIL, manual page](https://manpages.debian.org/jessie/libmotif-dev/UIL.5.en.html)
- [im: `coders/uil.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/uil.c)
- <https://man.archlinux.org/man/pamtouil.1.en>
- [Manual of `pamtouil`](https://netpbm.sourceforge.net/doc/pamtouil.html)
