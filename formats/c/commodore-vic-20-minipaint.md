---
id: commodore-vic-20-minipaint
name: "Commodore VIC-20 MINIPAINT"
also_known_as: []
kinds: ["raster"]
extensions: ["mg"]
mime_types: []
platforms: ["VIC-20"]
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

- Description: <https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/SUPPORTED.md>
- [GoDot: VC20 MiniPaint loader](https://www.godot64.de/german/l_minipaint.htm): the parts of the file, and the BASIC extension that they come from (in German)

## Samples

- [dexvert samples: minipaintMG](https://sembiance.com/fileFormatSamples/image/minipaintMG/)

## Original software

No copy was found. The items of the Internet Archive were searched by title. The forum Denial refuses automated readers and was not searched.

## Related formats

- [Best Paint](../c/commodore-vic-20-best-paint.md) and [Picasso](../c/commodore-vic-20-picasso.md): other picture formats for the VIC-20

## Technical specification

From RECOIL's source. Bytes 15 and 16 have the colours that the whole picture shares. The pixels start at 17, kept in columns of 8. From 3,857 on, half a byte gives the colour of each square of 8 × 16 pixels. If that number is 8 or more, the square has four colours and pixels of double width; if not, it has two.

In the computer's memory the file starts at `$10F1`:

| Offset | Content |
|---|---|
| 0 | load address `F1 10` |
| 2 | the line of BASIC, 13 bytes; the last three are 0 |
| 15 | value for the video chip's register `$900E`; its high half is a colour |
| 16 | value for the register `$900F`: background and border |
| 17 | pixels, 3,840 bytes, in upright strips 8 pixels wide |
| 3,857 | colours, 120 bytes, row by row |
| 3,977 | a routine that shows the picture, 120 bytes |

Nothing is packed. GoDot's page names Minigrafik by Michael Kircher, an extension for the computer's BASIC, as the origin of the format.

How RECOIL finds the colour of a pixel:

- The strips are 192 bytes long, one after the other from left to right.
- The byte for the colours of two squares has the left one in its low half and the right one in its high half. A row of 20 squares takes 10 bytes.
- In a square with four colours, 0 is the high half of byte 16, 1 its low three bits, 2 the colour of the square minus 8, and 3 the high half of byte 15.
- In a square with two colours, a set bit has the colour of the square and a clear one the high half of byte 16. If bit 3 of byte 16 is 0, the two are exchanged.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (read since version 6.4.5, 27 October 2024)
- [recoil: `recoil.fu` line 10386](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10386)
- [GoDot: VC20 MiniPaint loader](https://www.godot64.de/german/l_minipaint.htm)
