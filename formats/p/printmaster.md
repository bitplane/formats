---
id: printmaster
name: "PrintMaster"
also_known_as: []
kinds: ["raster"]
extensions: ["sdr", "shp", "sdx", "gra"]
mime_types: []
platforms: ["DOS", "Commodore 64", "Amiga", "Apple II"]
developers: ["Unison World"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "PrintMaster"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["printMasterShape"]
opened_by: "open tool"
status: researched
needs: []
---

# PrintMaster

The clip art of PrintMaster, a program for printing cards, signs, banners and calendars at home. Each picture is black and white, with 88 × 52 pixels.

The program was so much like [The Print Shop](../t/the-print-shop.md) that Broderbund took its maker, Unison World, to court and won. The clip art files are much alike too. The name PrintMaster was later sold on several times and used for programs for Windows.

## How to recognise it

A clip art file (`.shp`) begins `0B 34 58`: 11 bytes in a row, 52 rows, 88 pixels. The next picture begins with the same bytes 577 bytes later. The names are in a second file with the same name and the ending `.sdr`.

## Versions and variants

| Version | What is different | Source |
|---|---|---|
| clip art of the DOS program | many pictures in one `.shp`, their names in a `.sdr` | PM-PS-BS.DOC, deark |
| the same from NewsMaster | an index file `.sdx` is added; its layout wasn't found | ArchiveTeam wiki |
| single pictures on the C64 | one picture in a file, with a marker before each row | GoDot |

The project files of the Windows program are another format: see [PrintMaster Gold document](../p/printmaster-gold-document.md).

## What opens it

| Program | What it does |
|---|---|
| deark | writes each picture of a `.shp` as an image; the names of the `.sdr` can be given to it as an option |
| GoDot | loads the single pictures on a C64 |
| PM-PS-BS | a DOS program with its Turbo Pascal source: turns `.sdr` and `.shp` into Print Shop files or BASIC graphics, and Print Shop files into `.sdr` and `.shp` |
| XnView | named in its format list, depth unknown |

This comes from the tools' own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PM_PS_BS.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHV_E/PM_PS_BS.ZIP): `PM-PS-BS.DOC` by John Paul Michalski (1987) describes `.sdr` and `.shp` byte by byte; the converter's source is in the same archive
- [deark: `modules/printshop.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/printshop.c#L14): a reader for the clip art of PrintMaster and The Print Shop
- [GoDot: PrintMaster loader](https://www.godot64.de/german/l_pmaster.htm): the single pictures of PrintMaster and The Print Shop on the C64 (in German)
- [GoDot: `loaders/l_PrintMaster.a`](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_PrintMaster.a): the source of that loader
- [Wikipedia: PrintMaster](https://en.wikipedia.org/wiki/PrintMaster): history of the program
- [Wikipedia: Broderbund Software Inc. v. Unison World, Inc.](https://en.wikipedia.org/wiki/Broderbund_Software_Inc._v._Unison_World,_Inc.): the court case, decided on 8 October 1986

## Samples

- <http://cd.textfiles.com/swinnund/disk3/CLIPART/>: BOBPMGR?.EXE, KENSPM.EXE, MONEYPM.EXE, PEANUTS2.EXE, PM*.EXE and SYMBOLS.EXE, which are [self-extracting ZIP files](https://fileformats.archiveteam.org/wiki/Self-extracting_ZIP)
- <http://cd.textfiles.com/somuch/smsharew/CLIPART/>: PM-*.ZIP
- <http://www.page6.org/st_lib/standard/st0140.php>
- [offwall.zip](http://cd.textfiles.com/internetconnection/graphics/offwall.zip)
- [dexvert samples: printMasterShape](https://sembiance.com/fileFormatSamples/image/printMasterShape/)

## Original software

None recorded yet.

## Related formats

- [The Print Shop](../t/the-print-shop.md): its clip art has the same pictures without the header and the last byte
- [PrintMaster Gold document](../p/printmaster-gold-document.md): the projects made with the Windows program

## Technical specification

### Clip art: `.sdr` and `.shp`

The `.sdr` file has only names, 16 bytes each, in ASCII. Shorter names are filled with 0 bytes. The first name belongs to the first picture of the `.shp` file, and so on.

The `.shp` file has one picture after the other, 577 bytes each:

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | bytes in a row, 11 (`0B`) |
| 1 | 1 | rows, 52 (`34`) |
| 2 | 1 | pixels in a row, 88 (`58`) |
| 3 | 1 | 0 |
| 4 | 572 | the pixels, 11 bytes for each row, not packed |
| 576 | 1 | 0 |

The leftmost pixel is in the highest bit, and 1 is black. deark takes the size from bytes 1 and 2 and works out the length of a row from the width. It stops at the first picture that doesn't begin with `0B`.

A Print Shop picture for DOS is just the 572 bytes, so the converter only leaves out the five others. The names are the same.

### Single pictures on the C64

GoDot's page and source describe the picture files of PrintMaster and those of The Print Shop together. None of them is packed, and 1 is black. On GoDot's page the names end with `.gra`.

| Offset | Size | PrintMaster |
|---|---|---|
| 0 | 1 | `50` |
| 1 | 1 | `77` or `87` |
| 2 | 2 | `58 00`; the meaning isn't known |
| 4 | 2 | height, 52 |
| 6 | 1 | width, 88 |
| 7 | 52 × 12 | the rows: a byte `8B`, then 11 bytes of pixels |

GoDot's loader checks only the first two bytes. It skips the rest of the header and the byte before each row without looking at them.

The files of The Print Shop begin with 2 bytes, `00 A0` for the pictures of 88 × 52 pixels and `00 58` for those of 48 × 45. In the loader the rows follow at once, 11 or 6 bytes each. The table on GoDot's page gives the header of 7 bytes for both programs, but the loader skips it only for PrintMaster.

## Open questions and notes

- PM-PS-BS.DOC says 576 bytes for a picture, but its own numbers give 577 (4 + 572 + 1), and so do its source and deark. It also calls `34` "54 bits high"; it is 52.
- Wikipedia's fact box gives March 1985 for the first release, its text and the ArchiveTeam wiki 1986. The court case of Broderbund against Unison World has a number from 1985 (C-85-3457), so the earlier year is used here.

## Sources

- Date: [Wikipedia: PrintMaster](https://en.wikipedia.org/wiki/PrintMaster)
- [ArchiveTeam wiki: PrintMaster](https://fileformats.archiveteam.org/wiki/PrintMaster)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 318
- [PM_PS_BS.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHV_E/PM_PS_BS.ZIP)
- [deark: `modules/printshop.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/printshop.c#L14)
- [GoDot: PrintMaster loader](https://www.godot64.de/german/l_pmaster.htm)
- [GoDot: `loaders/l_PrintMaster.a`](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_PrintMaster.a)
- [Wikipedia: Broderbund Software Inc. v. Unison World, Inc.](https://en.wikipedia.org/wiki/Broderbund_Software_Inc._v._Unison_World,_Inc.)
