---
id: printmaster
name: "PrintMaster"
also_known_as: []
kinds: ["raster"]
extensions: ["sdr", "shp", "sdx", "sig", "pmx"]
mime_types: []
platforms: []
developers: ["Encore, Inc."]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "PrintMaster"
  pronom: ["fmt/1300", "fmt/1302"]
  wikidata: []
  loc: []
  dexvert: ["printMasterShape"]
opened_by: "open tool"
status: researched
needs: []
---

# PrintMaster

PrintMaster is a Design & Print software package. Released originally in 1986. Company was sued for its similarity to [The Print Shop](../t/the-print-shop.md) product and was eventually acquired and sold as another software title. Products were bought and sold, partnered with, many times by MicroLogic, Mindscape, The Learning Company, Mattel, ExpressIt, Riverdeep, Broderbund and currently Encore systems. Released in Windows and Macintosh compatible versions. 

Early versions of the PrintMaster desktop publishing software stored clip art in a pair of files: an .SDR file containing names, and an .SHP file containing graphics. The file formats are fairly similar to those used by [The Print Shop](../t/the-print-shop.md).

A related(?) program named NewsMaster also used .SDR and .SHP files, and added an .SDX index file.

## How to recognise it

Clip art files (`.shp`) begin with the byte `0B`, usually `0B 34 58`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| PrintMaster Gold Project | 1 | [fmt/1302](https://pronom.nationalarchives.gov.uk/fmt/1302) |
| Broderbund The Print Shop/PrintMaster/American Greetings Project | 10-23 | [fmt/1300](https://pronom.nationalarchives.gov.uk/fmt/1300) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: .shp libraries, with names from the .sdr file; the notes do not mention .sdx, .sig or .pmx |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PrinterMaster v7 (Windows 95)](https://archive.org/details/PrintMaster_v7.0_-_Win95_Eng)
- [PrintMaster Gold v1 emulation/download](https://archive.org/details/msdos_PrintMaster_Gold_1.00.04_5.25)

## Documentation

- [PM_PS_BS.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHV_E/PM_PS_BS.ZIP) → PM-PS-BS.DOC - Has a description of SDR/SHP format

- [GoDot: PrintMaster loader](https://www.godot64.de/german/l_pmaster.htm): the single pictures of PrintMaster and The Print Shop on the C64 (in German)

### More links

- [PrintMaster](https://en.wikipedia.org/wiki/PrintMaster)
- [Project File version compatibility](http://forums.encoreusa.com/tm.asp?m=37111)

## Samples

- [PrintMaster 4 Card project sample](https://web.archive.org/web/19980505093924/http://printmaster.com/images/gallery/freeseas/seastemp/vday4.car)
- <http://cd.textfiles.com/swinnund/disk3/CLIPART/> → BOBPMGR?.EXE, KENSPM.EXE, MONEYPM.EXE, PEANUTS2.EXE, PM*.EXE, SYMBOLS.EXE ([Self-extracting ZIP](https://fileformats.archiveteam.org/wiki/Self-extracting_ZIP) format)
- <http://cd.textfiles.com/somuch/smsharew/CLIPART/> → PM-*.ZIP
- <http://www.page6.org/st_lib/standard/st0140.php>
- [offwall.zip](http://cd.textfiles.com/internetconnection/graphics/offwall.zip)
- [dexvert samples: printMasterShape](https://sembiance.com/fileFormatSamples/image/printMasterShape/)

## Original software

None recorded yet.

## Related formats

- [The Print Shop](../t/the-print-shop.md): its clip art files are similar
- [PrintMaster Gold document](../p/printmaster-gold-document.md): the pages made with the Windows program

## Technical specification

What the ArchiveTeam wiki says:

### Format details

#### Format Compatibility

Most PrintMaster files from version 2 forward are cross compatible with "[The Print Shop](../t/the-print-shop.md)" and "American Greetings" software.

- PrintMaster version 1 files by MicroLogic Software have file header beginning with "`MLSDOC`".
- PrintMaster version 2, 3, and 4 produced by MicroLogic or MindScape software. All are in the ["OLE2" document container format](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File).
- PrintMaster 7, 8, 10, 11, 12, 15, 16, 17, 18, and 18.1 produced by The Learning Company & Broderbund). All are in the ["OLE2" document container format](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File).
- Versions 2 through 18.1 are in OLE container containing a file named "PMW Document" with a file header beginning with the ascii "`PrintMaster Gold Document`"
- PrintMaster Platinum 2.0, 2011, 2012, 5.0, 6.0, 7.0 and current 8.0 all use a new file format for all project types. >PMX is a ZIP/XML format

Project File Types:

| Project Type | Extension | Project Type | Extension |
|---|---|---|---|
| Banners | .BAN | Half-fold Cards | .HCR |
| Booklets & Brochures | .BRO | Labels | .LBL |
| Business Cards | .BIZ | Letterhead | .LET |
| Calendars | .CAL | Newsletters, Resumes, Albums | .NWS |
| Cards | .CAR | Note Cards | .NOT |
| Certificates | .CER | Postcards | .PCR |
| Envelopes | .ENV | Quick/Easy Prints | .PHP |
| Fax Sheets | .FAX | T-Shirts/Transfers | .TSH |
| Forms, Signs & Posters | .SIG | Web Pages | .WEB |
| Crafts | .CFT | Stickers | .STI |

#### Click Art

An SHP file consists of a sequence of image segments. Each segment consists of a 4-byte header that includes the height and width, followed by the image data, followed by a 1-byte trailer. The first byte is `0B`, the second the height and the third the width. In deark a row has (width + 7) ÷ 8 bytes, the leftmost pixel is in the highest bit, and 1 is black.

#### Single pictures on the C64

From GoDot's description. The files have no load address and aren't packed. On disk their names end with `.gra`.

| Offset | Content |
|---|---|
| 0 | `pW` or `pG` for PrintMaster, `00 A0` or `00 58` for the two kinds of [The Print Shop](../t/the-print-shop.md) |
| 2 | `58 00`; the meaning isn't known |
| 4 | height, 2 bytes: 52, or 45 for the second kind of The Print Shop |
| 6 | width: 88, or 48 for the second kind |
| 7 | rows of pixels, one bit each; in PrintMaster files each row starts with the byte `8B` |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PrintMaster>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PrintMaster), CC0
- [deark: `modules/printshop.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/printshop.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 318
- [deark: `modules/printshop.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/printshop.c#L14)
- [PM_PS_BS.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHV_E/PM_PS_BS.ZIP)
- [GoDot: PrintMaster loader](https://www.godot64.de/german/l_pmaster.htm)
- [PrintMaster](https://en.wikipedia.org/wiki/PrintMaster)
- [Project File version compatibility](http://forums.encoreusa.com/tm.asp?m=37111)
