---
id: dxf-drawing-interchange-format
name: "DXF (Drawing Interchange Format)"
also_known_as: []
kinds: ["vector"]
extensions: ["dxf"]
mime_types: ["image/vnd.dxf"]
platforms: ["DOS", "Windows", "macOS", "Unix"]
developers: ["Autodesk"]
first_released: "1982"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DXF (Drawing Interchange Format)

DXF is Autodesk's published format for exchanging CAD drawings between AutoCAD and other programs. It is usually a text file.

## How to recognise it

Extension `.dxf`. Text files usually start with a line containing `0`, then `SECTION`; a comment (`999`) can come first. Binary files start with `AutoCAD Binary DXF`, then `0D 0A 1A 00`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| text | December 1982 | came with AutoCAD 1.0 | [Wikipedia: AutoCAD DXF](https://en.wikipedia.org/wiki/AutoCAD_DXF) |
| binary | October 1988 | added in AutoCAD release 10; 20 to 30% smaller | [Wikipedia: AutoCAD DXF](https://en.wikipedia.org/wiki/AutoCAD_DXF), Encyclopedia of Graphics File Formats |

The contents follow the AutoCAD versions; see [DWG (AutoCAD Drawing)](../d/dwg-autocad-drawing.md).

## What opens it

| Program | What it does |
|---|---|
| ezdxf (Python, MIT) | specialist library: reads, changes and writes |
| GNU LibreDWG | converts to and from DWG |
| GDAL DXF vector driver | reads and writes |
| LibreCAD | reads and writes |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: AutoCAD DXF](https://en.wikipedia.org/wiki/AutoCAD_DXF), with links to Autodesk's reference for each version
- [AutoCAD DXF File Format Summary](https://www.fileformat.info/format/dxf/egff.htm), Encyclopedia of Graphics File Formats

## Samples

None recorded yet.

## Original software

- AutoCAD, Autodesk, commercial; reads and writes

## Related formats

- [DWG (AutoCAD Drawing)](../d/dwg-autocad-drawing.md): AutoCAD's own format
- [DXB (Drawing Interchange Binary)](../d/dxb-drawing-interchange-binary.md): a reduced binary form

## Technical specification

A list of pairs: a number called the group code, which says what kind of value follows, and the value. In text files each is on its own line. In binary files the code is one byte and the value a 2-byte integer, an 8-byte floating-point number or a string ending in zero. The pairs make up sections, for settings, tables, blocks and drawing objects.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/AutoCAD_DXF>
- <https://gdal.org/en/stable/drivers/vector/dxf.html>
- <https://raw.githubusercontent.com/LibreCAD/LibreCAD/master/README.md>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 54
- [Wikipedia: AutoCAD DXF](https://en.wikipedia.org/wiki/AutoCAD_DXF)
- [Encyclopedia of Graphics File Formats: DXF](https://www.fileformat.info/format/dxf/egff.htm)
- [ezdxf](https://ezdxf.readthedocs.io/en/stable/introduction.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (AutoCAD Drawing eXchange Format)
- [IANA: image/vnd.dxf](https://www.iana.org/assignments/media-types/image/vnd.dxf)
