---
id: pagemaker
name: "PageMaker (PMD, PM3 to PM6, P65)"
also_known_as: ["Aldus PageMaker", "Adobe PageMaker"]
kinds: ["document, catalogue or container"]
extensions: ["pmd", "pmt", "pm3", "pm4", "pm5", "pm6", "p65", "pt3", "pt4", "pt5", "pt6", "t65"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Aldus", "Adobe"]
first_released: "1985"
date_basis: "sourced: [PageMaker on the file formats wiki](http://fileformats.archiveteam.org/wiki/PageMaker)"
registry_ids:
  just_solve: "http://fileformats.archiveteam.org/wiki/PageMaker"
  pronom: ["fmt/876", "x-fmt/351", "x-fmt/352", "x-fmt/173", "x-fmt/174", "x-fmt/181", "fmt/1718"]
  wikidata: []
  loc: []
  dexvert: ["document/pageMaker"]
opened_by: "open tool"
status: researched
needs: ["specification", "versions"]
---

# PageMaker (PMD, PM3 to PM6, P65)

Documents of PageMaker, the program that started desktop publishing on the Macintosh in 1985. It lays out text and pictures on pages for print. InDesign took its place.

## How to recognise it

In versions 4 and 5 for Windows, the bytes `FF 99` stand at offset 6; on the Macintosh, `99 FF`. TrID gives the same place for `.pm3`. From version 6 the file is an OLE compound file, `D0 CF 11 E0 A1 B1 1A E1`.

## Versions and variants

| Version | Document | Template | Macintosh type |
|---|---|---|---|
| 3 | `.pm3` | `.pt3` | `ALB3`, template `ALT3` |
| 4 | `.pm4` | `.pt4` | `ALB4` |
| 5 | `.pm5` | `.pt5` | `ALB5` |
| 6 | `.pm6` | `.pt6` | `ALB6` |
| 6.5 | `.p65` | `.t65` | `AB65` |
| 7 | `.pmd` | `.pmt` | |

## What opens it

| Program | What it does |
|---|---|
| libpagemaker | open source library; turns the pages into drawings |
| InDesign up to CS6 (closed) | opens PageMaker 6.0 to 7.0 |
| PageMaker (closed) | the original program |

## Documentation

- [PageMaker](http://fileformats.archiveteam.org/wiki/PageMaker) on the file formats wiki
- [libpagemaker, PMDParser.cpp](https://github.com/umanwizard/libpagemaker/blob/569793227202e1c0dbb8e6784140d2b2d0c2db75/src/lib/PMDParser.cpp): source code that reads the files
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-p.html)

## Samples

- [Samples for dexvert](http://sembiance.com/fileFormatSamples/document/pageMaker) (not opened)
- [Classroom in a Book, PageMaker 6.5](https://archive.org/details/Adobe_PageMaker_6.5_Classroom_in_a_Book_WM_Adobe_Press_90006504_04-97_1997), disc with sample files (not opened)

## Original software

- [Aldus PageMaker on WinWorld](https://winworldpc.com/product/aldus-pagemaker) (not opened)

## Related formats

- [QuarkXPress (QXD, QXP)](../q/quarkxpress.md) and [FrameMaker (FM, BOOK)](../f/framemaker.md): the rivals
- [Page-Maker page (Nemesis)](../p/page-maker-nemesis.md): another program with nearly the same name
- [PmDraw (OS/2)](../p/pmdraw.md), [PictureMan picture (PMP, PMD)](../p/pictureman.md), [PMD model (MikuMikuDance)](../m/mikumikudance-pmd.md) and [PMG Designer](../p/pmg-designer.md) use `.pmd` for something else

## Technical specification

Aldus and Adobe did not publish the layout. The source code of libpagemaker is the best description that was found.

## Open questions and notes

None recorded yet.

## Sources

- [PageMaker](http://fileformats.archiveteam.org/wiki/PageMaker)
- [libpagemaker, PMDParser.cpp](https://github.com/umanwizard/libpagemaker/blob/569793227202e1c0dbb8e6784140d2b2d0c2db75/src/lib/PMDParser.cpp)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-p.html)
