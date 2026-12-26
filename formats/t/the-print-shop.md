---
id: the-print-shop
name: "The Print Shop"
also_known_as: []
kinds: ["raster"]
extensions: ["nam", "dat", "pnm", "pog"]
mime_types: []
platforms: ["Apple II", "Commodore 64", "DOS", "Windows", "Classic Mac OS"]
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

Clip art and projects of The Print Shop, Broderbund's program for printing cards, signs, banners and letterheads at home. It was sold for many computers and under many names, among them The New Print Shop, Deluxe, Ensemble, Professional and Premier.

The DOS version keeps its clip art in two files whose names begin with `GR`: the names in a `.nam` file and the pictures in a `.dat` file. The New Print Shop has `.pnm` and `.pog` files instead.

There are many other endings for borders, fonts and coloured pictures, among them `.png`, `.cng`, `.pbg`, `.pbd`, `.pob`, `.pfn` and `.pnf`. They are not described here.

## How to recognise it

The old clip art files have no mark of their own. What deark goes by:

- `.dat` (DOS): the name begins with `GR`, and the length is a multiple of 572 bytes
- `.pog` (The New Print Shop): the length is a multiple of 572 bytes, plus 10

The projects of the later Windows programs can be told by their first bytes, given with each version below.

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
| GoDot | loads the single pictures of the C64, on a C64 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PSVU](http://cd.textfiles.com/powerpakgold/GRAPHV_E/PSVU.ZIP) - DOS program that displays New Print Shop .POG/.PNM files.

## Documentation

- [CiderPress II: Print Shop graphics](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/PrintShop-notes.md): clip art, borders and fonts of the Apple II and IIGS versions
- [PM_PS_BS.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHV_E/PM_PS_BS.ZIP): `PM-PS-BS.DOC` by John Paul Michalski (1987) describes `.nam` and `.dat` and how they differ from PrintMaster's files
- [deark: `modules/printshop.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/printshop.c): a reader for `.dat`, `.pog` and the clip art of PrintMaster
- [GoDot: `loaders/l_PrintMaster.a`](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_PrintMaster.a): the source of a loader for the single pictures on the C64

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

A `.dat` file has one picture of 572 bytes after the other, without a header: 52 rows of 11 bytes, the leftmost pixel in the highest bit, 1 for black. The names are in the `.nam` file, 16 bytes of ASCII for each picture, filled up with 0 bytes.

A `.pog` file is the same after a header of 10 bytes, with its names in a `.pnm` file. The last 2 bytes of the header are the number of pictures, low byte first. deark doesn't read the other 8.

On the C64 a picture is a file of its own. It has a load address of 2 bytes and then the rows, not packed. `00 A0` stands before pictures of 88 × 52 pixels (574 bytes), `00 58` before those of 48 × 45 (272 bytes). This is from the source of GoDot's loader.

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
- Project types and versions: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/The_Print_Shop)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 638
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 369
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PrintShop`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PrintShop)
- <https://raw.githubusercontent.com/fadden/CiderPress2/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/PrintShop-notes.md>
- [CiderPress II: PrintShop-notes.md](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/PrintShop-notes.md)
- [PM_PS_BS.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHV_E/PM_PS_BS.ZIP)
- [deark: `modules/printshop.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/printshop.c)
- [GoDot: `loaders/l_PrintMaster.a`](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_PrintMaster.a)
