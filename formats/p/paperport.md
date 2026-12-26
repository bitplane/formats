---
id: paperport
name: "PaperPort (MAX)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["max", "ptn"]
mime_types: []
platforms: []
developers: ["Visioneer, ScanSoft, Nuance"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "PaperPort (MAX)"
  pronom: ["fmt/1223", "fmt/1224", "fmt/1225", "fmt/1339"]
  wikidata: ["Q29651047"]
  loc: []
  dexvert: ["paperPortMAX"]
opened_by: "open tool"
status: researched
needs: []
---

# PaperPort (MAX)

PaperPort (MAX) is a proprietary image format used in early versions of the PaperPort document scanning and management software originally from Visioneer, then ScanSoft then Nuance Communications. In version 14 they switched to MAX files being read-only and to using the [PDF](https://fileformats.archiveteam.org/wiki/PDF) format instead (source: <http://supportcontent.nuance.com/paperport/14/doc/Getting_Started_Guide.pdf#page=16>), making it possible to use standard tools with the files instead of being locked into proprietary tools from the original vendor.

## How to recognise it

Paperport MAX files begin with three bytes in ascii "`ViG`"

- PaperPort 2 files begin with  `ViGAe` or `ViGBe`
- PaperPort 3-4 files begin with  `ViGCj`
- PaperPort 5-7 files begin with  `ViGEm`
- PaperPort 8-12 files begin with  `ViGFk`

In order to migrate from version 2 to 5-7 you need to first convert to version 3-4 using the utility included with the install. (source: <http://nuance.custhelp.com/app/answers/detail/a_id/1473/kw/MAX>)

Names other tools give it: `PaperPort scanned document/image`, `Visioneer PaperPort`, `Archive: PaperPort`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| PaperPort MAX | 2 | [fmt/1223](https://pronom.nationalarchives.gov.uk/fmt/1223) |
| PaperPort MAX | 3-4 | [fmt/1224](https://pronom.nationalarchives.gov.uk/fmt/1224) |
| PaperPort MAX | 5-7 | [fmt/1225](https://pronom.nationalarchives.gov.uk/fmt/1225) |
| PaperPort MAX | 8-12 | [fmt/1339](https://pronom.nationalarchives.gov.uk/fmt/1339) |

## What opens it

| Program | What it does |
|---|---|
| Paperman | reads `.max` files and writes its own variant of them; converts to PDF. Open source; it used to be called Maxview |
| PaperPort | wrote the format in its early versions; version 14 only reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Official site](http://www.nuance.com/for-business/by-product/paperport/index.htm)
- [Wikipedia article](https://en.wikipedia.org/wiki/PaperPort)
- [Visioneer Wikipedia article](https://en.wikipedia.org/wiki/Visioneer)
- [General information on MAX files and the MAX to PDF Converter utility](http://nuance.custhelp.com/app/answers/detail/a_id/6327/~/general-information-on-max-files-and-the-max-to-pdf-converter-utility)
- [Converting MAX to PDF (instructional video)](https://www.youtube.com/watch?v=e9Q05nxV_8Y)
- [PaperPort User Guides](http://support.nuance.com/usersguides/default.asp?UsersGuidesProduct=paperport) (dead link, no archived copy found)
- [Paperman: `filemax.cpp`](https://github.com/sjg20/paperman/blob/4c9dee679e459f9e1cbdcadcc5f2098b28a55b31/filemax.cpp): the layout is written out in comments at the top

## Samples

- [dexvert samples: paperPortMAX](https://sembiance.com/fileFormatSamples/image/paperPortMAX/)

## Original software

- PaperPort, Windows. Its predecessor, MaxMate, came out in 1994 ([Wikipedia](https://en.wikipedia.org/wiki/PaperPort)).
- [PaperPort 3.01](https://winworldpc.com/product/paperport) (1995) for Windows 3.1 and 95, at WinWorld
- [PaperPort 5.2](https://archive.org/details/paper-port-52) for Windows 95 and NT, at the Internet Archive
- [PaperPort Deluxe 6.1](https://archive.org/details/PaperPort_Deluxe_6.1_Windows_1999) (1999) at the Internet Archive

## Related formats

None recorded yet.

## Technical specification

From the comments in Paperman's source, worked out by its author and with many fields still unknown. A header gives the number of pages and of chunks and the positions of several tables. Each chunk starts with the 16-bit value 0x5A56 and a size.

A page image chunk has the size in pixels, resolution, bits per pixel, number of channels and preview size, then the picture cut into tiles. The source decodes tiles with fax Group 4 coding or, for 8-bit and 24-bit pictures, JPEG. The oldest files have the same parts at other positions.

## Open questions and notes

- PaperPort also has files with the ending `.ptn`, which hold small previews. [Konvertor](https://www.logipole.com/formats-g-en.htm), a closed program for Windows, reads them by its own list. How they are built isn't known

## Sources

- Date: <https://en.wikipedia.org/wiki/PaperPort>, first released 30 May 1995
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PaperPort_(MAX)), CC0
- <https://raw.githubusercontent.com/sjg20/paperman/4c9dee679e459f9e1cbdcadcc5f2098b28a55b31/README.md>
- <https://sourceforge.net/projects/maxview/>
- [dexvert: `src/format/image/paperPortMAX.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/paperPortMAX.js)
- [Paperman: `filemax.cpp`](https://github.com/sjg20/paperman/blob/4c9dee679e459f9e1cbdcadcc5f2098b28a55b31/filemax.cpp)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
