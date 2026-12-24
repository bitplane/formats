---
id: jw-cad-drawing
name: "JW_CAD drawing (DOS)"
also_known_as: ["JWC"]
kinds: ["vector"]
extensions: ["jwc"]
mime_types: []
platforms: ["DOS", "PC-98"]
developers: ["JW_CAD's authors"]
first_released: "~1993"
date_basis: "date of the oldest files found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jwcadData"]
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# JW_CAD drawing (DOS)

Drawings from JW_CAD for DOS, a free 2D drawing program from Japan that was much used by architects there. The Windows version, Jw_cad, has a format of its own, JWW.

## How to recognise it

The file starts with the text `jw_cad(c)data`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| no mark at byte 22 | in files from 1993 | the scales are whole numbers | the files |
| `f` at byte 22 | in files from the same years | the scales are 4-byte floats, so all that follows is 32 bytes later | the files |

The DOS program ended with version 2.22H in January 1999 ([a Japanese wiki](https://pedia.3rd-in.co.jp/wiki/Jw%20cad)).

## What opens it

| Program | What it does |
|---|---|
| Jw_cad for Windows (free, closed) | reads and writes JWC, [by a review of 2000](https://forest.watch.impress.co.jp/article/2000/11/28/jw_win.html) |

No open reader was found. No files were opened with Jw_cad to test it.

## Documentation

[The same wiki](https://pedia.3rd-in.co.jp/wiki/Jw%20cad) says that the format was published. The description itself was not found.

## Samples

- at least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=jwcadData), most dated 1993 to 1997

## Original software

- JW_CAD for DOS came free with many books and discs in Japan. Copies are on some of the discs that DiscMaster lists.
- [Jw_cad for Windows](https://www.jwcad.net/) is still free and still being developed

## Related formats

None recorded yet. JWW, the format of the Windows version, has no page yet.

## Technical specification

This was worked out from 14 files; the program was neither run nor taken apart. In all 14 the parts add up to the exact size of the file. They were drawn and look right, except for one that has only a single text in it and one whose own title says that it has faulty lines.

Numbers have the low byte first. Coordinates are 4-byte floats in millimetres on the paper, x to the right and y up. Texts are in Shift-JIS.

### Head

| Offset | Meaning |
|---|---|
| 0 | `jw_cad(c)data`, filled up with dots |
| 22 | `f` if the scales are floats |
| 40 | title, and more lines of text at every 32 bytes |
| 200 | four lines of settings as text with commas, each filled up and ended by byte 10 |
| 1731 | 11 u16 widths of a letter, in tenths of a millimetre: the free size, then sizes 1 to 10 |
| 1753 | 11 u16 heights, in the same way |
| 1797 | scale of each of the 16 groups of layers, as u16 or 4-byte float; 50 means 1:50 |

The settings lines change in length, but always end before byte 800. The first line starts with the numbers of lines, arcs, texts and points. The third line starts with two addresses of the program's memory, such as `59C7:0000,59C7:00BF`; the distance between them is the size of the strings.

The offsets from here on are 32 higher in files with `f`. At 2373 is one byte for each group, with the group in the high four bits and its current layer in the low four. The objects start at 2389:

| Part | Size of one |
|---|---|
| lines | 22 |
| arcs | 32 |
| texts | 24 |
| strings | |
| points | 12 |
| names of the layers | 256 of 8 bytes |
| names of the groups | 16 of 16 bytes |

### Objects

Line: x, y of both ends; at 16 line type, pen, layer; 3 bytes not known.

Arc: centre and radius; at 12 u16 height as a part of the width, in 1/10,000; at 14, 18 and 22 start, end and tilt as i32 in 1/65,536 of a degree; at 26 line type, pen, layer; 3 bytes not known. It runs anticlockwise. If start and end are the same it is a full circle or ellipse.

Text: x, y of the start and the end of its base line; at 16 u16 offset of the string; at 18 a leftover memory address; at 20 the number of its size, 1 to 10; at 21 layer; 2 bytes not known. A string is ended by 0.

Point: x, y; 4 bytes, among them pen and layer.

A layer byte has the group, 0 to 15, in the high four bits and the layer in it in the low four. So a drawing has 16 groups of 16 layers. Each group has a name and a scale of its own.

There are no symbols, dimensions or fills as objects in these files; they are lines, arcs and texts.

## Open questions and notes

- The last 3 bytes of a line or an arc are often the same for neighbours. They may link the pieces of one hatching, curve or symbol.
- What most of the settings mean was not worked out.

## Sources

- <https://pedia.3rd-in.co.jp/wiki/Jw%20cad>
- <https://forest.watch.impress.co.jp/article/2000/11/28/jw_win.html>
- <https://www.jwcad.net/>
- Date and versions: the dates of the files on DiscMaster
