---
id: ohrrpgce-font
name: "OHRRPGCE font (FNT, OHF)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt", "ohf"]
mime_types: []
platforms: ["Windows", "Linux", "macOS", "Android"]
developers: ["James Paige", "OHRRPGCE Developers"]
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

# OHRRPGCE font (FNT, OHF)

The letters of the OHRRPGCE, a free program for making role-playing games. Each game has one font of 256 characters. Inside the game file it is a piece called `.FNT`, and a font on its own is an `.OHF` file. The content is the same.

## How to recognise it

The length is 2055 bytes, and the first byte is `FD`. This is the mark of a file written with `BSAVE` in BASIC, so other files have it too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OHRRPGCE](https://github.com/ohrrpgce/ohrrpgce) | its editor reads and writes the fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OHRRPGCE wiki: FNT](https://rpg.hamsterrepublic.com/ohrrpgce/FNT)
- OHRRPGCE, [`allmodex.bas`](https://github.com/ohrrpgce/ohrrpgce/blob/1e1ca17103778bcba7fcfba2167bd11da863b6d0/allmodex.bas), `font_loadold1bit`, and [`util.bas`](https://github.com/ohrrpgce/ohrrpgce/blob/1e1ca17103778bcba7fcfba2167bd11da863b6d0/util.bas), `xbload` and `xbsave`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `FD` |
| 1 | 2 | segment; the program writes 0x9999 and ignores it |
| 3 | 2 | offset, 0 and ignored |
| 5 | 2 | length: 2048, low byte first |
| 7 | 2048 | 256 characters |

A character is 8 × 8 pixels in 8 bytes. A byte is a **column**, from left to right. Its lowest bit is the pixel at the top, and 1 is ink.

## Open questions and notes

- The first version was written in 1996 in QuickBASIC on a DOS computer, by the readme, and released in 1997, by Wikipedia. Whether it had the same font file is not known.

## Sources

- Date: no source
- [OHRRPGCE wiki: FNT](https://rpg.hamsterrepublic.com/ohrrpgce/FNT)
- OHRRPGCE, [`util.bas`](https://github.com/ohrrpgce/ohrrpgce/blob/1e1ca17103778bcba7fcfba2167bd11da863b6d0/util.bas), [`allmodex.bas`](https://github.com/ohrrpgce/ohrrpgce/blob/1e1ca17103778bcba7fcfba2167bd11da863b6d0/allmodex.bas), [`fontedit.bas`](https://github.com/ohrrpgce/ohrrpgce/blob/1e1ca17103778bcba7fcfba2167bd11da863b6d0/fontedit.bas)
- Developer: [Wikipedia: OHRRPGCE](https://en.wikipedia.org/wiki/OHRRPGCE)
- Platforms: [OHRRPGCE, readme](https://github.com/ohrrpgce/ohrrpgce/tree/1e1ca17103778bcba7fcfba2167bd11da863b6d0)
