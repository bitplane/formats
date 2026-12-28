---
id: dwg-autocad-drawing
name: "DWG (AutoCAD Drawing)"
also_known_as: []
kinds: ["vector"]
extensions: ["dwg", "dwt"]
mime_types: ["image/vnd.dwg"]
platforms: ["DOS", "Windows", "macOS", "Unix"]
developers: ["Mike Riddle", "Autodesk"]
first_released: "1982"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dwg"]
opened_by: "open tool"
status: researched
needs: []
---

# DWG (AutoCAD Drawing)

DWG is the drawing file of AutoCAD. It was first the format of a program called Interact, by Mike Riddle, which Autodesk licensed in 1982 as the basis for AutoCAD. Autodesk has not published it.

## How to recognise it

Extension `.dwg`; `.dwt` for templates. The first six characters give the version; see the table.

## Versions and variants

| Signature | Version | Source |
|---|---|---|
| `MC0.0` | AutoCAD 1.0 (1982) | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1.2`, `AC1.40`, `AC1.50`, `AC2.10`, `AC2.21`, `AC2.22`, `AC1001` | up to 2.22 | TrID |
| `AC1002`, `AC1003` | 2.5, 2.6 | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1004`, `AC1006` | 9, 10 | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1009` | 11 and 12 | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1012`, `AC1014` | 13, 14 | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1015` | 2000 to 2002 | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1018` | 2004 to 2006 | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1021` | 2007 to 2009 | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1024` | 2010 to 2012 | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1027` | 2013 to 2017 | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |
| `AC1032` | 2018 and later | [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg) |

## What opens it

| Program | What it does |
|---|---|
| AutoCAD | original program: reads and writes |
| GNU LibreDWG (C, GPL) | reads all versions, but skips some advanced objects from 2010 on; writes up to version 2000; converts to DXF, JSON, SVG and PostScript |
| GDAL, CAD driver | reads, with its own library libopencad; only some versions |
| GDAL, DWG driver | needs the Open Design Alliance's closed library |
| dwg2SVG, dwg2bmp, uniconvertor | separate converters |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GNU LibreDWG](https://www.gnu.org/software/libredwg/), with links to specifications worked out by others
- [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg)

## Samples

- [dexvert samples: dwg](https://sembiance.com/fileFormatSamples/image/dwg/)

## Original software

- AutoCAD, Autodesk, commercial
- Visio IntelliCAD 98 (Windows, 1998), on the CD [WinWares Pro 98 volume 7](https://archive.org/details/wwp98-7) on archive.org, and the later [IntelliCAD 2000](https://archive.org/details/intellicad-2000). The [read-me of IntelliCAD 98](https://discmaster.textfiles.com/view/34684/wwp98-7.zip/wwp98-7/Cad/Visio%20IntelliCAD%2098/readme.txt) covers its use of DWG files. Neither was run for this page

## Related formats

- [DXF (Drawing Interchange Format)](../d/dxf-drawing-interchange-format.md): Autodesk's published format for the same drawings
- [DWF](../d/dwf.md): for publishing drawings

## Technical specification

A binary format that has changed many times; there is no official description. LibreDWG's site links to the unofficial ones.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/.dwg>
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [dexvert: `src/format/image/dwg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dwg.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 53
- [gdal: `doc/source/drivers/vector/dwg.rst` line 8](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/vector/dwg.rst#L8)
- [Wikipedia: .dwg](https://en.wikipedia.org/wiki/.dwg)
- [GNU LibreDWG](https://www.gnu.org/software/libredwg/)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (AutoCAD R1.0 Drawing)
- [IANA: image/vnd.dwg](https://www.iana.org/assignments/media-types/image/vnd.dwg)
