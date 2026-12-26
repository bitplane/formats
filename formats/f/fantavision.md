---
id: fantavision
name: "Fantavision movie (FANT, MVE)"
also_known_as: ["FORM FANT", "IFF-FANT"]
kinds: ["animation", "vector"]
extensions: ["mve"]
mime_types: []
platforms: ["Amiga", "DOS"]
developers: ["Broderbund"]
first_released: "1988"
date_basis: "sourced: the description of the Amiga format is dated 5 May 1988"
registry_ids:
  just_solve: "Fantavision"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fantavision"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Fantavision movie (FANT, MVE)

Drawn animations from Fantavision, a program that first came out for the Apple II in 1985. A file only has some key pictures made of polygons, lines, dots, texts and bitmaps. The program works out the pictures in between.

## How to recognise it

- Amiga: `FORM` at the start and `FANT` at offset 8
- DOS: the bytes `B4 05`, according to Just Solve and TrID

## Versions and variants

The versions for the Amiga and for DOS (`.mve`) have different files. The program also exists for the Apple II and the Apple IIGS; nothing was found about the layout of their files. On the Apple II, side 2 of the disk holds the movies.

## What opens it

| Program | What it does |
|---|---|
| [fantavision-converter](https://github.com/jaymanu79/fantavision-converter) (Python, partly AI-written) | turns Amiga files into moving SVG pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fantavision (Reloaded)](https://github.com/Michaelangel007/apple2_fantavision_reloaded/blob/cb4aa516a44a7e340e06e75559d1b999b3089880/README.md), a long study of the Apple II program: how it starts, how the disk is protected and how to copy it, which files lie where on the disk. The file of a movie is an open question there too.
- [`FantForm.h`](https://web.archive.org/web/20091121222117/http://amigan.1emu.net/reg/FANT.txt) (archived), by Steve Hales for Broderbund
- [fantavision-converter: README](https://github.com/jaymanu79/fantavision-converter/blob/02981ad152f9d7b2c2de544abbb5ee915eeda6d1/README.md): what its author learned from Broderbund's player and from files

## Samples

None recorded yet.

## Original software

- [Fantavision for the Apple IIGS](https://archive.org/details/a2gs_Fansion_1987_Broderbund) (1987), disk images at the Internet Archive
- [Fantavision at WinWorld](https://winworldpc.com/product/fantavision)
- [User's manual for the 8-bit Apple II](https://archive.org/details/FantavisionUsersManualForAppleII8Bit) (1985)

None of them was opened for this page.

## Related formats

- [ILBM](../i/ilbm.md): the bitmaps inside

## Technical specification

**Amiga.** From `FantForm.h`, with corrections from fantavision-converter. Numbers have the high byte first and 2 bytes, unless noted. The parts of the IFF file come in this order:

1. `FHDR`
2. a `FORM ILBM` for the background, if there is one, and one for each bitmap
3. for each sound a `FORM 8SVX` and a `SEFX` with its settings
4. for each key picture: `FRAM`, a `SEFX` for each sound that starts or changes here, and the objects. An object is a `POLY`. A text also has two `CSTR`: the text and the name of the font

**`FHDR`** (92 bytes)

| Offset | Meaning |
|---|---|
| 0 | points for each object |
| 2 | objects for each picture |
| 4 | number of bit planes |
| 6 | width and height |
| 10 | number of the background colour |
| 12 | memory size and unused bytes in `FantForm.h`; the converter finds a palette of 32 colours here |
| 76 | number of key pictures |
| 78 | number of sounds |
| 80 | number of bitmaps |
| 82 | not 0: the first bitmap is the background |
| 84 | speed: 100 is normal, 50 is half. In most files the converter found 0 here |

**`FRAM`** (88 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 go on, 1 repeat, 2 go to another picture |
| 2 | 4 | number of a picture for this. For repeating, `FantForm.h` calls it the first one to repeat, the converter the last one, counted from 0 |
| 6 | 1 | how often to repeat |
| 8 | 2 | number of pictures in between |
| 10 | 2, 2 | sound for two channels; −1 none, −2 change the sound that plays, −3 stop |
| 14 | 2 | number of objects |
| 16 | 64 | palette: 32 colours with 4 bits each for red, green and blue |
| 80 | 2, 2 | move the picture sideways and up or down |
| 84 | 2 | 1 draw on both screens, 32 (hex 20) don't clear the background |

**`POLY`** (36 bytes and the points)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of points |
| 2 | 2 | kind in the low byte, and flags |
| 4 | 2 | colour; from 32 on a pattern |
| 6 | 8 | left, top, right, bottom |
| 14 | 2 | depth: higher ones are drawn later |
| 16 | 1 | size of dots |
| 17 | 1 | style of the outline: 0 on all sides, 1 every other side and so on |
| 18 | 2 | colour of the outline |
| 20 | 2 | number of the bitmap, or −1 |
| 22 | 2, 2 | true width and height of the bitmap |
| 26 | 2 | length of the text |
| 28 | 2 | 0 left, 1 centred, 2 right |
| 30 | 1 | size of the text |
| 31 | 1 | style of the text |
| 32 | 4 | not used |
| 36 | 2, 2 | x and y of each point |

| Kind | Meaning |
|---|---|
| 0 | filled polygon |
| 1 | open line |
| 2 | closed line |
| 3 | text |
| 4 | round dots at the points |
| 5 | square dots at the points |
| 6 | a bitmap at each point |
| 7 | a bitmap |

Flags (hex): 1000 the bitmap has a mask, 2000 stays in the background, 4000 outline in the second colour, 8000 selected in the program. An object with exactly 7000 is deleted and isn't shown.

Between two key pictures an object moves towards the one with the same number in the next picture.

**DOS.** No description was found.

## Open questions and notes

- `FantForm.h` counts patterns as colours 32 to 1120. The converter reads such a number as (pattern + 1) × 32 plus the first colour; the second colour is 31 less the first.
- Whether the number of pictures in between belongs to the way to the next key picture or from the last one isn't certain.

## Sources

- [Just Solve the File Format Problem: Fantavision](http://fileformats.archiveteam.org/wiki/Fantavision)
- [TrID's list](https://mark0.net/soft-trid-deflist.html): both marks
- [Wikipedia: Fantavision](https://en.wikipedia.org/wiki/Fantavision): the versions of the program
- [`FantForm.h`](https://web.archive.org/web/20091121222117/http://amigan.1emu.net/reg/FANT.txt)
- [fantavision-converter: README](https://github.com/jaymanu79/fantavision-converter/blob/02981ad152f9d7b2c2de544abbb5ee915eeda6d1/README.md)
