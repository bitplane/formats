---
id: electronic-arts-font
name: "Electronic Arts font (FFN, SFN, XFN, MFN)"
also_known_as: ["FFN", "SFN", "XFN", "MFN", "EA font", "FNTF"]
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: ["ffn", "sfn", "xfn", "mfn"]
mime_types: []
platforms: ["Windows", "PlayStation", "PlayStation 2", "Xbox", "PlayStation Portable", "GameCube", "Wii", "Game Boy Advance"]
developers: ["Electronic Arts"]
first_released: "<=1997"
date_basis: "sourced limit: the disc of [NHL 98](https://archive.org/details/nhl-98) has such files, the latest of 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Electronic Arts font (FFN, SFN, XFN, MFN)

The fonts of many games by Electronic Arts, such as FIFA, NHL, SSX and Need for Speed. One picture has all the letters, and a table says where each letter is and how far to go to the next one. The picture is stored just as in the maker's [FSH](../f/fsh-ea-sports.md) files.

## How to recognise it

Four letters at the start:

| Letters | Machine |
|---|---|
| `FNTF`, `FntF` | PC |
| `FNTI` | PC, in an early game |
| `FNTP`, `FntP` | PlayStation |
| `FNTS`, `FntS` | PlayStation 2 |
| `FNTX`, `FntX` | Xbox |
| `FNTM`, `FntM` | PSP |
| `FNTG`, `FntG` | GameCube, Wii |
| `FNTA`, `FntA` | Game Boy Advance |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [EA Font Manager](https://github.com/bartlomiejduda/EA-Font-Manager) | shows the letters and the table, and exchanges the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- EA Font Manager: [`ea_font_file.py`](https://github.com/bartlomiejduda/EA-Font-Manager/blob/5ae9b17ef02b0a630697208e29620f0f59ff2ccf/src/EA_Font/ea_font_file.py), [`dir_entry.py`](https://github.com/bartlomiejduda/EA-Font-Manager/blob/5ae9b17ef02b0a630697208e29620f0f59ff2ccf/src/EA_Font/dir_entry.py) and [`constants.py`](https://github.com/bartlomiejduda/EA-Font-Manager/blob/5ae9b17ef02b0a630697208e29620f0f59ff2ccf/src/EA_Font/constants.py)
- [Template for a hex editor](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/Binary%20Templates/EA_FONT_SFN_FFN_XFN_MFN.bt) by the same author
- [Reverse Engineering Wiki: EA FFN SFN Font](https://rewiki.miraheze.org/wiki/EA_FFN_SFN_Font), with a list of games

## Samples

- [NHL 98](https://archive.org/details/nhl-98): `NHL98/REQUIRED/FONT.FFN`, `GAMEFNT1.FFN`, `HUGENUMS.FFN`, `M7.FFN`, `SMALL.FFN` and `EURO10BI.FFN`

## Original software

- [NHL 98](https://archive.org/details/nhl-98), 1997, for Windows
- [SSX](https://archive.org/details/ssx-usa), for the PlayStation 2
- [NHL 2000, demo](https://archive.org/details/NHL2000), 1999, for Windows

## Related formats

- [FSH (EA Sports)](../f/fsh-ea-sports.md): the pictures of the same maker, with the kinds of pixels

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | letters, see above |
| 4 | 4 | size of the file |
| 8 | 2 | version × 100, so 304 is 3.04 |
| 10 | 2 | number of letters |
| 12 | 4 | flags |
| 16 | 1 + 1 | shift in x and y |
| 18 | 1 | height above the baseline |
| 19 | 1 | height below it |
| 20 | 4 | offset of the table of letters |
| 24 | 4 | offset of the kerning, or 0 |
| 28 | 4 | offset of the picture |

From version 100 on, 96 more bytes follow. Offsets count from the start of the file.

| Bits of the flags | Meaning |
|---|---|
| 0, 1, 2 | smooth edges, shadow, outline |
| 3 | in the memory of the graphics chip |
| 8–9 | baseline: 0 Latin, 1 Kanji, 2 hanging, as for Arabic |
| 10, 11 | upright writing, right to left |
| 16–17 | codes: 0 ASCII, 1 Unicode, 2 Shift JIS |
| 18 | long entries in the table |

**Entry for a letter**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | code |
| 2 | 1 + 1 | width, height |
| 4 | 2 + 2 | x and y in the picture |
| 8 | 1 | step to the next letter; in long entries the step for upright writing |
| 9 | 1 + 1 | shift in x and y, with sign |
| 11 | 1 | number of kerning pairs, only from version 200 on |
| 12 | 2 | long entries: first kerning pair |
| 14 | 2 | long entries: step to the next letter |

So an entry has 11, 12 or 16 bytes.

**Kerning.** The number of pairs (4 bytes), then 4 or 8 bytes for each. From version 310 on: first letter (2), change with sign (1), second letter (1). Before: first letter (2), second (2), change (1), 3 bytes unused.

**Picture.** The same block as in an FSH file: a header of 16 bytes with the kind of pixels, sizes and flags, then the pixels, then more blocks, for example a palette. There is only one picture. If the top bit of the kind is set, the pixels are packed. If the flag for it is set, they are in the order of the machine. For the letters `FntF`, `FNTI` and the Xbox the program takes that as Morton order.

## Open questions and notes

- This page rests on one person's work: the program, the template and the wiki name the same author.
- The program reads the shifts of the letters without sign, the newer template with sign.
- What the 96 bytes from version 100 on mean is not known. The program does not read them.

## Sources

- Date: the disc of [NHL 98](https://archive.org/details/nhl-98) has such files, the latest of 1997
- EA Font Manager: [`ea_font_file.py`](https://github.com/bartlomiejduda/EA-Font-Manager/blob/5ae9b17ef02b0a630697208e29620f0f59ff2ccf/src/EA_Font/ea_font_file.py), [`dir_entry.py`](https://github.com/bartlomiejduda/EA-Font-Manager/blob/5ae9b17ef02b0a630697208e29620f0f59ff2ccf/src/EA_Font/dir_entry.py), [`constants.py`](https://github.com/bartlomiejduda/EA-Font-Manager/blob/5ae9b17ef02b0a630697208e29620f0f59ff2ccf/src/EA_Font/constants.py), [`common_ea_dir.py`](https://github.com/bartlomiejduda/EA-Font-Manager/blob/5ae9b17ef02b0a630697208e29620f0f59ff2ccf/src/EA_Font/common_ea_dir.py)
- [Template for a hex editor](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/Binary%20Templates/EA_FONT_SFN_FFN_XFN_MFN.bt)
- [Reverse Engineering Wiki](https://rewiki.miraheze.org/wiki/EA_FFN_SFN_Font)
