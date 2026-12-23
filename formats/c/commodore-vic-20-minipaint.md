---
id: commodore-vic-20-minipaint
name: "Commodore VIC-20 MINIPAINT"
also_known_as: []
kinds: ["raster"]
extensions: ["mg"]
mime_types: []
platforms: ["Commodore VIC-20"]
developers: []
first_released: "~2017"
date_basis: "estimate, with a sourced limit of <=2024"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["minipaintMG"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# Commodore VIC-20 MINIPAINT

Pictures of 160 × 192 pixels from MINIPAINT, a drawing program for the Commodore VIC-20. A file is also a program that can be started.

## How to recognise it

The files are 4,097 bytes long and start `F1 10 0C 12 D8 07 9E 20 38 35 38 34`, which is a line of BASIC with the command `SYS 8584`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 4,097 bytes; the picture is a program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: minipaintMG](https://sembiance.com/fileFormatSamples/image/minipaintMG/)

## Original software

None recorded yet.

## Related formats

- [Best Paint](../c/commodore-vic-20-best-paint.md) and [Picasso](../c/commodore-vic-20-picasso.md): other picture formats for the VIC-20

## Technical specification

From RECOIL's source. Bytes 15 and 16 have the colours that the whole picture shares. The pixels start at 17, kept in columns of 8. From 3,857 on, half a byte gives the colour of each square of 8 × 16 pixels. If that number is 8 or more, the square has four colours and pixels of double width; if not, it has two.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (read since version 6.4.5, 27 October 2024)
- [recoil: `recoil.fu` line 10386](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10386)
