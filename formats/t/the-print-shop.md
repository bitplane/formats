---
id: the-print-shop
name: "The Print Shop"
also_known_as: []
kinds: ["raster"]
extensions: ["nam", "dat", "pnm", "pog"]
mime_types: []
platforms: ["Apple II", "DOS", "Windows", "Macintosh"]
developers: ["Broderbund"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "The Print Shop"
  pronom: ["fmt/1299", "fmt/1300", "fmt/1301", "x-fmt/168"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# The Print Shop

The Print Shop is a desktop publishing application from Broderbund. Released with names "The Print Shop", The Print Shop Deluxe", The Print Shop Professional", "The Print Shop Ensemble", "The Print Shop Premier", along with others.

Early versions of it stored clip art libraries in a pair of files whose names begin with "GR", and which apparently use extensions ".NAM" and ".DAT". The .NAM file contains names, and the .DAT file contains graphics.

A version of it named The New Print Shop used a variant format with filename extensions ".PNM" and ".POG".

There are many other file extensions, for different graphics formats, format versions, border graphics, fonts, etc. These include .PNG, .CNG, .PBG, .PBD, .POB, .PFN, .PNF, and probably many others. More research is needed here.

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Broderbund Print Shop Deluxe | 1-4 | [x-fmt/168](https://pronom.nationalarchives.gov.uk/x-fmt/168) |
| Broderbund The Print Shop/PrintMaster/American Greetings Project | 10-23 | [fmt/1300](https://pronom.nationalarchives.gov.uk/fmt/1300) |
| The Print Shop Project | 2-5 | [fmt/1301](https://pronom.nationalarchives.gov.uk/fmt/1301) |
| Broderbund Print Shop Deluxe | 5-6 | [fmt/1299](https://pronom.nationalarchives.gov.uk/fmt/1299) |

## What opens it

| Program | What it does |
|---|---|
| deark | reads `.dat` and `.pog` clip art |
| XnView | named in its format list, depth unknown |
| PNGCrushCS | reads one 88x52 picture for each file |
| CiderPress II | reads the Apple II and Apple IIGS clip art and fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PSVU](http://cd.textfiles.com/powerpakgold/GRAPHV_E/PSVU.ZIP) - DOS program that displays New Print Shop .POG/.PNM files.

## Documentation

- [CiderPress II: Print Shop graphics](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/PrintShop-notes.md): clip art, borders and fonts of the Apple II and IIGS versions

## Samples

#### NAM/DAT
- <http://cd.textfiles.com/swinnund/disk3/CLIPART/> → PS?.EXE, PSCHURCH.EXE, PSFLAGS.EXE, PSGRAPH?.EXE, PSRGANG.EXE ([Self-extracting ZIP](https://fileformats.archiveteam.org/wiki/Self-extracting_ZIP) format)
- <http://cd.textfiles.com/hamradio/misc/hamgraph/>
#### PNM/POG
- <http://cd.textfiles.com/swinnund/disk3/CLIPART/> → NPS?.EXE ([Self-extracting ZIP](https://fileformats.archiveteam.org/wiki/Self-extracting_ZIP) format)
#### Various
- Some files at <http://cd.textfiles.com/640swstudio/CLIPART/> ([index](http://cd.textfiles.com/640swstudio/CLIPART/FILES.BBS))
- Some files at <http://cd.textfiles.com/somuch/smsharew/CLIPART/>
- Some files at <http://cd.textfiles.com/powerpakgold/GRAPHC_F/> ([index](http://cd.textfiles.com/powerpakgold/GRAPHC_F/DIRX.LST))
- [dexvert samples: printShopDAT](https://sembiance.com/fileFormatSamples/archive/printShopDAT/)

## Original software

None recorded yet.

## Related formats

- [PrintMaster](../p/printmaster.md) (similar application)
- [PrintPartner](../p/printpartner.md) (similar application)

## Technical specification

The program first came out in 1984 for the Apple II. Its clip art has 88x52 pixels in black and white, with the first pixel in the highest bit. A set bit is black. When printed, each pixel becomes twice as wide and three times as high. The Apple IIGS version also has clip art in eight colours, stored as three pictures: yellow, then magenta, then cyan.

The Apple II version also has:

- Borders of 12×12 pixels, in files of 144 or 148 bytes.
- Fonts with 59 characters, from the space to Z. `@` stands for the chosen picture. The file has 59 widths, 59 heights, the low bytes of 59 addresses, the high bytes, and then the pixels, one bit each, with the lowest bit first. The addresses count from `6000`, where the program loads the file. Fonts made with the Print Shop Companion have 12 more bytes in front.

This is from [CiderPress II's notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/PrintShop-notes.md).

What the ArchiveTeam wiki says:

### Format details

#### Format Compatibility

The Print Shop versions 20-23.1 can open files from the following (source: <http://forums.encoreusa.com/tm.asp?m=42138):>

- The Print Shop® version 10 and newer
- American Greetings® CreataCard® 5 and newer
- American Greetings® Spiritual Expressions 3 and newer
- American Greetings® Print! Premium 3 and newer
- [PrintMaster](../p/printmaster.md)® version 7 and newer

#### Click Art

A DAT file consists of a 572-byte [raw bitmap](../r/raw-bitmap.md) segment for each (bi-level, 88×52) image. It is usually a multiple of 572 bytes in size.

POG files are apparently the same as DAT files, except that they begin with a 10-byte header.

#### The Print Shop versions 1-4

Deluxe Versions 1 (1992) to version 4 (1996) uses 5 - 7 extensions to identify project types. File headers begin with ascii `PSDeluxe` or `PrintShopDeluxe`.  

| Project Type | Extension | Project Type | Extension |
|---|---|---|---|
| Banners | .PDB | Stationary | .PDL |
| Calendars | .PDC | Signs & Posters | .PDS |
| Certificates | .PCC | Cards | .PDG |
| Labels | .PDA |  |  |

#### The Print Shop versions 5-6

Versions 5-6 (1997-1999) uses 15 different extensions, identical to earlier versions but different structure, to identify project types. Files are in a proprietary format, header begins with hex values "`79 A6 00 00 49 49 49 49 38`" 

| Project Type | Extension | Project Type | Extension |
|---|---|---|---|
| Banners | .PDB | Letterhead | .PDL |
| Blank Pages & Signs | .PDS | Online Greetings | .PSO |
| Business Cards | .PCB | Pamphlets | .PDP |
| Calendars | .PDC | Photo Pages | .PHO |
| Certificates | .PCC | Postcards | .PCP |
| Envelopes | .PCE | Post-It Notes | .PPI |
| Greeting Cards | .PDG | Labels | .PDA |

#### The Print Shop versions 10-23.1

Versions 10-23.1 (2000-2010) uses 20 extensions to identify project types. All are in the ["OLE2" document container format](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File).

| Project Type | Extension | Project Type | Extension |
|---|---|---|---|
| Banners | .BAN | Half-fold Cards | .HCR |
| Booklets & Brochures | .BRO | Labels | .LBL |
| Business Cards | .BIZ | Letterhead | .LET |
| Calendars | .CAL | Newsletters, Resumes, Albums | .NWS |
| Cards | .CAR | Note Cards | .NOT |
| Certificates | .CER | Postcards | .PCR |
| Envelopes | .ENV | Quick Prints | .PHP |
| Fax Sheets | .FAX | Transfers | .TSH |
| Forms, Signs & Posters | .SIG | Web Pages | .WEB |
| Crafts | .CFT | Stickers | .STI |

#### The Print Shop versions 2-5

Versions 2.0 (2010) through 5.0 (2019) use the file Format .PSproj for all projects. Software cannot open previous versions.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/The_Print_Shop>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/The_Print_Shop), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 638
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 369
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PrintShop`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PrintShop)
- <https://raw.githubusercontent.com/fadden/CiderPress2/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/PrintShop-notes.md>
- [CiderPress II: PrintShop-notes.md](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/PrintShop-notes.md)
