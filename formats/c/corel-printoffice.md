---
id: corel-printoffice
name: "Corel PrintOffice project"
also_known_as: ["CPO", "CPD"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["cpo", "cpd"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
first_released: "<=1997"
date_basis: "sourced limit: dates of the samples on the disc"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering"]
---

# Corel PrintOffice project

Print projects of Corel PrintOffice, a program for small offices that makes banners, cards, brochures and other print work.

## How to recognise it

The file is an OLE compound file (D0 CF 11 E0 A1 B1 1A E1) with the streams `Header`, `Contents` and `Thumbnail` and a storage called `Images`. `Header` is 44 bytes long and begins with 01 03 00 00 07 0A 00 FE BA 30 01 (hexadecimal) in all 14 samples.

## Versions and variants

The projects on the disc have the ending `.cpo`. Lists of file endings give `.cpd` for a "PrintOffice drawing"; no such file is on the disc.

## What opens it

| Program | What it does |
|---|---|
| Corel PrintOffice (Windows, closed) | the program itself |

The small picture and the size of the page were read for this page with the layout below.

## Documentation

No description was found. The layout below comes from the files themselves.

## Samples

- [Disc of Corel PrintOffice](https://archive.org/details/Corel_PrintOffice_-_Win95_Eng): 2,869 projects, for example in the folder `SAMPLES/BANNERS`

## Original software

- [Corel PrintOffice](https://archive.org/details/Corel_PrintOffice_-_Win95_Eng) (1998) for Windows 95, the disc, at the Internet Archive

Fourteen projects of the disc were opened for this page. The program was not run.

## Related formats

- [Corel Print House project](../c/corel-print-house.md): the similar program for homes, with a file built alike
- [Corel Photo House](../c/corel-photo-house.md): a photo program by the same maker
- [CorelDRAW](../c/coreldraw.md): the drawing program of the same maker

## Technical specification

Tested on 14 banners. All numbers have the low byte first.

**`Header`**, 44 bytes. At offset 23 stand four 32-bit numbers with a sign: left, top, right and bottom edge of the work, measured from its middle in ten thousandths of a millimetre (254,000 to the inch). The banners come out at 30 x 7.5, 30.5 x 8.5 and 20 x 8.5 inches.

**`Contents`** is packed with deflate, without the head of a zlib or gzip file. All 14 unpack to the end; `DANCE.CPO` grows from 16,874 to 36,353 bytes. Inside stands a tree of objects. Names of their classes can be read: `WGraphicPage`, `WGraphicGroup`, `WGraphicShape`, `WGeoCurve`, `WGeoRect`, `WGeoTextO`, `WFillHandle`, `WOutlineHandle`, `WArtisticTextStyle` and others, and also the texts and the names of fonts. The numbers between them aren't known.

**`Thumbnail`** holds a picture of 96 x 96 dots with one byte per dot and a list of only as many colours as it needs. The numbers in this table are those of `DANCE.CPO`:

| Offset | Bits | What it is |
|---|---|---|
| 0x00 | 32 | size of what follows: 9,348 |
| 0x04 | | `UI`, two zero bytes, then the size less 32 as a 32-bit number: 9,316 |
| 0x24 | | `RI`, then 9,316 again |
| 0x2E | 32 | where the dots start, counted from `RI`: 100 |
| 0x3A | 32 | width: 96 |
| 0x3E | 32 | height: 96 |
| 0x74 | 16 | number of colours, 4 to 29 seen: 6 |
| 0x76 | | colours, 3 bytes each: blue, green, red |
| after them | | dots, up to the end of the stream, the bottom row first |

All 14 small pictures come out right with this layout, to the last byte. It is the same as in [Corel Print House](../c/corel-print-house.md).

**`Images`** was empty in the two files looked at.

## Open questions and notes

- The objects in `Contents`
- What a `.cpd` file is

## Sources

- Date: the samples on the [disc](https://archive.org/details/Corel_PrintOffice_-_Win95_Eng) are dated September 1997, its help files June 1998
- The layout: 14 projects of the same disc
