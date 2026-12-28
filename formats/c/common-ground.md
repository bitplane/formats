---
id: common-ground
name: "Common Ground Digital Paper"
also_known_as: ["DigitalPaper", "DP"]
kinds: ["document, catalogue or container"]
extensions: ["dp"]
mime_types: ["application/commonground"]
platforms: ["Classic Mac OS", "Windows"]
developers: ["No Hands Software", "Hummingbird"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Common_Ground"
  pronom: ["fmt/2077", "fmt/2078", "fmt/2079"]
  wikidata: []
  loc: []
  dexvert: ["commonGround"]
opened_by: "unproven decoder only"
status: researched
needs: ["specification"]
---

# Common Ground Digital Paper

Finished pages with text and pictures, to be read on a computer that lacks the program they were made with. Common Ground was an early rival of Adobe's Acrobat. It could make a document from any Windows or Macintosh program. No Hands Software sold it from 1993 and Hummingbird bought it in 1996.

## How to recognise it

Four letters at offset 8: `CGDC`, `DPL2`, `DPL3` or `DPL4`. The eight bytes before them differ from file to file. On a Macintosh the type is `CGDC` and the creator `CGVM`.

## Versions and variants

| Letters | Version |
|---|---|
| `CGDC` | the first |
| `DPL2` | made with version 3 |
| `DPL3` | made with version 4, according to [a study of the format](https://preservation.tylerthorsted.com/2023/10/20/common-ground/) |
| `DPL4` | version 4, according to TrID |

A document can also be saved as a program, with the reader built in. Such a Macintosh file has the type `APPL` and the creator `CGSL`.

## What opens it

| Program | What it does |
|---|---|
| Common Ground and its free reader | the closed programs |
| [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2pdf/commonGround/commonGround.py) | makes PDF files from `CGDC` and `DPL2` documents. An AI program wrote this converter, and dexvert calls it "not complete" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tyler Thorsted: Common Ground](https://preservation.tylerthorsted.com/2023/10/20/common-ground/), a study of the program and its files
- [Notes of dexvert's converter](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2pdf/commonGround/commonGround.txt), written by an AI program

## Samples

- [27 files in dexvert's sample collection](https://sembiance.com/fileFormatSamples/document/commonGround/)
- [Five files by Tyler Thorsted](https://github.com/thorsted/PRONOM_Research/tree/main/Submissions/CommonGround/Samples), among them `password.dp`, which has a password
- [Common Ground 3.02](https://archive.org/details/common_ground_desktop_v3.02): eight `.DP` files in the folder `MANUALS`, among them the user guides for Macintosh and Windows

## Original software

- [Common Ground 1.02](https://archive.org/details/commonground_1993) (1993) for the Macintosh
- [Common Ground 1.0](https://winworldpc.com/product/common-ground) (1993) for Windows
- [Common Ground Desktop 3.02](https://archive.org/details/common_ground_desktop_v3.02) (Hummingbird, 1997) for Windows, with readers for UNIX and the source of a program for web servers, `CGWEB.C`
- The free reader of 1995 is `CGMINIVW.EXE` in `DISKS/INTERNET/TEXT/COMMONGD/WINDOWS` on [a CD of Dr. Dobb's Journal](https://archive.org/details/Dr.DobbsFileFormats)

None of them was opened for this page.

## Related formats

- [PDF](../p/pdf.md): the rival that won
- [PICT](../p/pict.md): the drawings inside, see below

## Technical specification

**These facts come from the notes of a converter written by an AI program.** No other layout was found. The numbers have four bytes, the high byte first.

| Offset | Size | Meaning in a `CGDC` file |
|---|---|---|
| 0 | 4 | length of the body, with this header |
| 4 | 4 | length of the trailer |
| 8 | 4 | `CGDC` |
| 12 | 4 | 0. The study shows a file with a password, and it has 1 here |

The two lengths add up to the length of the file. The body holds one Macintosh picture (PICT, version 2) for each page. A page begins with `00 11 02 FF 0C 00`. The eight bytes before that are its frame: top, left, bottom and right, two bytes each.

In a `DPL2` file the number at offset 0 is 24, the length of the header. The study shows a `DPL3` file with 32 there.

## Open questions and notes

- In a file with a password, the study found the header as usual but no readable text after it. It takes the rest to be encrypted.
- Version 2 files were not seen by the study.
- Nothing was found about the inside of version 4 files.

## Sources

- Programs: their pages under Original software, and the lists of files of [version 3.02](https://archive.org/details/common_ground_desktop_v3.02) and [the CD of Dr. Dobb's Journal](https://archive.org/details/Dr.DobbsFileFormats)
- Dates and versions: [Tyler Thorsted: Common Ground](https://preservation.tylerthorsted.com/2023/10/20/common-ground/)
- [Just Solve wiki: Common Ground](http://fileformats.archiveteam.org/wiki/Common_Ground): released 1993, type codes, MIME type
- `DPL4`: [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [Notes of dexvert's converter](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2pdf/commonGround/commonGround.txt)
