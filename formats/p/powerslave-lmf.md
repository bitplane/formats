---
id: powerslave-lmf
name: "LMF film (PowerSlave)"
also_known_as: ["Exhumed LMF"]
kinds: ["animation"]
extensions: ["mov"]
mime_types: []
platforms: ["DOS"]
developers: ["Lobotomy Software"]
first_released: "<=1996"
date_basis: "sourced limit: the date of a file in the demo"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# LMF film (PowerSlave)

A film of the shooter PowerSlave, also called Exhumed, for DOS (1997). The picture lies on its side: it is stored column by column. The tool only names one file with it, `book.mov`.

## How to recognise it

The file starts with the letters `LMF` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/lmf.rs`: a reader

## Samples

- [PowerSlave, demo](https://archive.org/details/PowerslaveDemo): `BOOK.MOV` in `pwrslave.zip`

## Original software

- [PowerSlave, demo](https://archive.org/details/PowerslaveDemo): `pwrslave.zip`, which has `BOOK.MOV`
- [PowerSlave](https://archive.org/details/msdos_Powerslave_1996) (DOS)
- [PowerSlave, beta version](https://archive.org/details/pwrslave) (1995, DOS)

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The head has 32 bytes: `LMF`, a space, and 28 unknown bytes. Then the parts follow, each with its kind (1 byte), the size of its data (4 bytes) and the data:

| Kind | Data |
|---|---|
| 1 | colours from number 0 on, red, green, blue up to 63, and one more byte. So a whole palette has the size 769 |
| 2 | sound, 8 bits without a sign, one channel, 22,050 samples in a second |
| 3 | changes of the picture |
| 4 | the frame is ready to be shown |

The picture has 320 × 200 pixels and is stored by columns: first the 200 pixels of the left column from the top down, then the next column.

**Changes:** number of the first column that changes (2 bytes), then up to the end of the part again and again:

1. how many pixels to skip (1 byte)
2. a number n (1 byte) and n plain pixels

Steps go from one column into the next. A skip of 255 with n = 0 can be used for longer ways.

The tool shows 10 frames in a second.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: the file list of the [demo](https://archive.org/details/PowerslaveDemo) gives 21 August 1996 for `BOOK.MOV`
- [PowerSlave at Wikipedia](https://en.wikipedia.org/wiki/PowerSlave): the names and the year of the game
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
