---
id: 3hs-theme
name: "3hs Theme (HSTX)"
also_known_as: ["3hs Theme Extensible", "HSTX"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["hstx"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["hShop developer team"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# 3hs Theme (HSTX)

The colours and pictures of the user interface of 3hs, a home-made program for the Nintendo 3DS.

## How to recognise it

The file starts with the letters `HSTX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [3hstool](https://github.com/p0mpurin/Rune3DS/blob/43c45e052754180f66bbf93531b1b90f9a904a55/3hstool/hstx.c) (C) | makes a theme from a text file and pictures |
| [3hs](https://github.com/Tescu48/3hs/blob/719ca92cd6dd0eeab88ae469f8c5a5ef886f86ea/source/ui/theme.cc) (C++) | uses them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [A description of the format](https://github.com/p0mpurin/Rune3DS/blob/43c45e052754180f66bbf93531b1b90f9a904a55/romfs/public/doc/hstx.html) comes with the program.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are high byte first.

| Offset | Size | What it is |
|---|---|---|
| 0x00 | 4 | `HSTX` |
| 0x04 | 4 | version of the format, 0 |
| 0x08 | 4 | version of the program it is made for: major × 2^20 + minor × 2^10 + patch |
| 0x0C | 4 | number of entries, at most 128 |
| 0x10 | 4 | size of the data part |
| 0x14 | 4 | where the name is in the data part |
| 0x18 | 4 | where the author is in the data part. 0: none |
| 0x1C | 20 | 0 |
| 0x30 | | the entries of 16 bytes, then the data part |

The two texts end with a zero byte.

An entry starts with a 4-byte number that says which part of the screen it is for.

| Entry | After the first 4 bytes |
|---|---|
| Colour, 0x1001 to 0x101B | 4 bytes red, green, blue, alpha, then 8 zero bytes |
| Picture, 0x2001 to 0x2009 | 4 bytes start in the data part, 2 bytes width, 2 bytes height, 4 zero bytes |

A picture is plain pixels of 4 bytes: red, green, blue and alpha. The tool refuses pictures wider than 400 or higher than 360 pixels.

## Open questions and notes

- The description shows a size field in the entries. The program that writes the files has none, and its entries are 16 bytes. The table follows the program.

## Sources

- Date: no source
- [HSTX description](https://github.com/p0mpurin/Rune3DS/blob/43c45e052754180f66bbf93531b1b90f9a904a55/romfs/public/doc/hstx.html)
- [3hstool, hstx.c](https://github.com/p0mpurin/Rune3DS/blob/43c45e052754180f66bbf93531b1b90f9a904a55/3hstool/hstx.c)
- [3hs, theme.cc](https://github.com/Tescu48/3hs/blob/719ca92cd6dd0eeab88ae469f8c5a5ef886f86ea/source/ui/theme.cc): its first lines name the hShop developer team, 2021 to 2022
