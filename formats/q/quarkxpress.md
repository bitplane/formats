---
id: quarkxpress
name: "QuarkXPress (QXD, QXP)"
also_known_as: ["QuarkXPress project", "QuarkXPress document"]
kinds: ["document, catalogue or container"]
extensions: ["qxd", "qxt", "qxp", "qpt", "qxl", "qxb", "qwd", "qwt", "qcd"]
mime_types: ["application/vnd.quark.quarkxpress"]
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Quark"]
first_released: "1987"
date_basis: "sourced: [QuarkXPress on the file formats wiki](http://fileformats.archiveteam.org/wiki/QuarkXPress)"
registry_ids:
  just_solve: "http://fileformats.archiveteam.org/wiki/QuarkXPress"
  pronom: ["x-fmt/182", "fmt/1317", "fmt/1318", "fmt/1319", "fmt/1320", "fmt/652", "fmt/1321", "fmt/1322", "fmt/685", "fmt/1323", "fmt/651", "fmt/1446", "fmt/1324", "fmt/1325", "fmt/1326", "fmt/1327", "fmt/1328", "fmt/1494", "fmt/1495", "fmt/2006", "fmt/2007", "fmt/2008"]
  wikidata: ["Q678036"]
  loc: []
  dexvert: ["document/quarkXPress"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# QuarkXPress (QXD, QXP)

Page layouts for magazines, newspapers and books. In the 1990s most of the printing trade worked with QuarkXPress. The program is still sold, and its files have changed with nearly every version.

## How to recognise it

At offset 2 stand the letters `IIXPR` (written on Windows) or `MMXPR` (written on the Macintosh). The version number follows at offset 8.

## Versions and variants

| Version | Year | Number at offset 8 |
|---|---|---|
| 1 | 1987 | `1C` |
| 2 | 1989 | `26` |
| 3.0 | 1990 | `36` |
| 3.1 | 1992 | `39` Macintosh, `3E` Windows |
| 3.2 | 1993 | `3C` |
| 3.3 | 1996 | `3F` |
| 4 | 1997 | `40`, `41` |
| 5 | 2002 | `42` |
| 6 | 2003 | `43` |
| 7 | 2006 | `44` |
| 8 | 2008 | `45` |
| 9 | 2011 | `46`; 9.1 `47`, 9.2 `48` |
| 10 | 2014 | `49`; 10.1 `4A` |
| 11 to 21 | 2015 to 2025 | `4B` to `55`, one step for each |
| 22 | 2026 | `56` |

| Ending | Content |
|---|---|
| `.qxd`, `.qxt` | document and template, versions 3.1 to 5 |
| `.qxp`, `.qpt` | project and project template, from version 6 |
| `.qxl` | library |
| `.qxb` | book |
| `.qwd`, `.qwt` | web document and template |

On the Macintosh the type is `XDOC`, or `XTMP` for a template.

## What opens it

| Program | What it does |
|---|---|
| QuarkXPress (closed) | the original program; version 10 and later need old files to be converted first |
| libqxp | open source library; reads versions 3.1 to 4.1 |

## Documentation

- [QuarkXPress](http://fileformats.archiveteam.org/wiki/QuarkXPress) on the file formats wiki: the table of versions
- [libqxp](https://github.com/fosnola/libqxp/tree/f161d0934ad4c6615fa6f8a4ecfb7431700fd2d5): source code that reads the files
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-q.html)

## Samples

- [QuarkXPress 4.1](https://archive.org/details/quarkxpress-4.1): lessons of 1997 and 1998 in the folder `TUTORIAL`, such as `LESSON5/POSTER.QX_`. The ending suggests that they are packed (not opened)

## Original software

- [QuarkXPress 4.1](https://archive.org/details/quarkxpress-4.1), 1999
- [QuarkXPress 6.0](https://archive.org/details/QuarkXPress60), 2003, for Windows

None of them was opened for this page.

## Related formats

- [QuarkXPress Color Library](../q/quarkxpress-color-library.md): colours from the same program
- [Quark Catalyst font](../q/quark-catalyst-font.md): a font file of another product of Quark
- [PageMaker (PMD, PM3 to PM6, P65)](../p/pagemaker.md) and [FrameMaker (FM, BOOK)](../f/framemaker.md): the rivals

## Technical specification

Quark has not published the layout. The source code of libqxp shows how versions 3.1 to 4.1 are read, for both byte orders: `II` stands for little-endian and `MM` for big-endian.

## Open questions and notes

None recorded yet.

## Sources

- [QuarkXPress](http://fileformats.archiveteam.org/wiki/QuarkXPress)
- [libqxp](https://github.com/fosnola/libqxp/tree/f161d0934ad4c6615fa6f8a4ecfb7431700fd2d5)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-q.html)
