---
id: harvard-graphics
name: "Harvard Graphics"
also_known_as: []
kinds: ["vector"]
extensions: ["cht", "ch3", "shw", "sh3", "pr4", "sym", "sy3", "prs", "hcx", "syw"]
mime_types: []
platforms: ["DOS"]
developers: ["Software Publishing Corporation"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Harvard Graphics"
  pronom: ["x-fmt/32", "x-fmt/101", "x-fmt/324", "x-fmt/325", "fmt/1491", "fmt/1492"]
  wikidata: []
  loc: []
  dexvert: ["harvardGraphicsChart"]
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
---

# Harvard Graphics

Harvard Graphics (originally named Harvard Presentation Graphics) was a presentation and vector graphics program, used mainly on the MS-DOS platform. Technical information about its file formats is difficult to find.

## How to recognise it

| Signature | File | Source |
|---|---|---|
| `PCOK` | chart, version A.01 | TrID (3 files) |
| `Falc` | chart, version 2 | TrID (125 files) |
| `HGB3` | chart, version 3 | TrID (233 files) |
| `FNTF` | font, version 3 | TrID (7 files) |
| `SHOW` | slide show (`.shw`), version 2 | TrID (15 files) |
| `DC FE`, and `00 C8 00 00 00` at offset 10 (hexadecimal) | presentation (`.prs`), versions 1 to 3 | TrID (6 files) |

Names other tools give it: `Harvard Graphics Chart`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Harvard Graphics Show | 2.0 | [x-fmt/324](https://pronom.nationalarchives.gov.uk/x-fmt/324) |
| Harvard Graphics Vector Graphics | 2.0 | [x-fmt/325](https://pronom.nationalarchives.gov.uk/x-fmt/325) |
| Harvard Graphics Show | 3.0 | [x-fmt/101](https://pronom.nationalarchives.gov.uk/x-fmt/101) |
| Harvard Graphics Chart | 3.0 | [x-fmt/32](https://pronom.nationalarchives.gov.uk/x-fmt/32) |

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | 1986 | named Harvard Presentation Graphics | [Wikipedia: Harvard Graphics](https://en.wikipedia.org/wiki/Harvard_Graphics) |
| 2 | 1987 | drawing tools | [Wikipedia: Harvard Graphics](https://en.wikipedia.org/wiki/Harvard_Graphics) |
| 3.0 | 1991 | | [Wikipedia: Harvard Graphics](https://en.wikipedia.org/wiki/Harvard_Graphics) |
| for Windows | 1991 | | [Wikipedia: Harvard Graphics](https://en.wikipedia.org/wiki/Harvard_Graphics) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Oracle Outside In (commercial SDK) | needs a closed or Windows-only part: "Harvard Graphics (DOS) Versions 2.x & 3.x" and Windows versions |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Canvas](https://fileformats.archiveteam.org/wiki/Canvas)

## Documentation

- Notes: none found; PRONOM x-fmt/32 has the "HGB3" signature

### More links

- [Harvard Graphics](https://en.wikipedia.org/wiki/Harvard_Graphics)
- [Harvard Graphics File Format Summary](https://www.fileformat.info/format/harvard/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [2345.ZIP](http://cd.textfiles.com/librisbritannia/GRAPHICS/CLIPASSD/2345.ZIP) - Contains some .SYM and .CHT files.
- [HMMWV.ZIP](http://cd.textfiles.com/640swstudio/CLIPART/HMMWV.ZIP)
- [POLIT.ZIP](http://cd.textfiles.com/640swstudio/CLIPART/POLIT.ZIP)
- [HGRAPH1.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHC_F/HGRAPH1.ZIP), [HVDGRAF1.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHC_F/HVDGRAF1.ZIP), [SYM6.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHC_F/SYM6.ZIP)
- [dexvert samples: harvardGraphicsChart](https://sembiance.com/fileFormatSamples/image/harvardGraphicsChart/)

## Original software

- Harvard Graphics 3.0; DOS; not stated
- [Harvard Graphics 3.0](https://archive.org/details/harvard-graphics-3.0) on archive.org
- The archive.org item does not say whether it is the DOS or the Windows edition
- [Harvard Presentation Graphics A.00](https://winworldpc.com/product/harvard-graphics), the first version for DOS, at WinWorld, with later versions for DOS and Windows
- [Harvard Graphics 3.05 for DOS](https://archive.org/details/hg3_msdos) (1992) at the Internet Archive
- [Harvard Graphics for Windows, demo](https://archive.org/details/HGWDEMO) (1991) at the Internet Archive
- [Harvard Graphics 98](https://archive.org/details/harvardgraphics98) at the Internet Archive, with the chart program ChartXL

## Related formats

- [Speedo](https://fileformats.archiveteam.org/wiki/Speedo) (.SPD) - Font format supported by Harvard Graphics 3.0

## Technical specification

What the ArchiveTeam wiki says:

### Formats

Some of the file formats used by Harvard Graphics are listed here, by file extension.

- .CHT - Chart (vector graphics) - [x-fmt/325](https://pronom.nationalarchives.gov.uk/x-fmt/325)
- .CH3 - Chart (v3) - [x-fmt/32](https://pronom.nationalarchives.gov.uk/x-fmt/32)
- .SHW - Show (v2) - [x-fmt/324](https://pronom.nationalarchives.gov.uk/x-fmt/324)
- .SH3 - Show (v3)  - [x-fmt/101](https://pronom.nationalarchives.gov.uk/x-fmt/101)
- .PRS - Presentation (v1-3) - [fmt/1491](https://pronom.nationalarchives.gov.uk/fmt/1491)
- .PR4 - Presentation (v4) - [fmt/1492](https://pronom.nationalarchives.gov.uk/fmt/1492)
- .SYM - Symbol (v2)
- .SY3 - Symbol file (v3)
- .PL - Palette
- .PL3 - Chart palette (v3)
- .PC3 - Custom palette (v3)
- .FN3 - Font (v3)

## Open questions and notes

- dexvert drives ACD Canvas 14 for these charts
- PNGCrushCS has a request for this format: [issue 925](https://github.com/Hawkynt/PNGCrushCS/issues/925)
- [FILExt's list](https://filext.com/list/h) gives `.hcx` for a chart of ChartXL and [another page of it](https://filext.com/list/s) `.syw` for a symbol (not checked: the site refuses automated readers). How these files begin isn't known

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Harvard_Graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Harvard_Graphics), CC0
- <https://docs.oracle.com/cd/E29542_01/doc.1111/e26693/dc_file_formats.htm>
- [dexvert: `src/format/image/harvardGraphicsChart.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/harvardGraphicsChart.js)
- <https://pronom.nationalarchives.gov.uk/x-fmt/32>
- <https://archive.org/details/harvard-graphics-3.0>
- [Wikipedia: Harvard Graphics](https://en.wikipedia.org/wiki/Harvard_Graphics)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Harvard Graphics Chart)
- [TrID: Harvard Graphics Presentation (v1-3)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/prs-hgw.trid.xml)
- [TrID: Harvard Graphics presentation (v2.x)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/shw-hg.trid.xml)
