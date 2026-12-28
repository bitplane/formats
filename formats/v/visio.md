---
id: visio
name: "Visio"
also_known_as: []
kinds: ["vector"]
extensions: ["vsd", "vss", "vst", "vdx", "vsx", "vtx", "vsdx", "vssx", "vstx", "vsdm", "vssm", "vstm", "vsw", "vsl"]
mime_types: ["application/vnd.visio"]
platforms: ["Windows"]
developers: ["Shapeware", "Microsoft"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Visio"
  pronom: ["fmt/442", "fmt/1508", "fmt/1509", "fmt/1510", "fmt/443", "fmt/924", "fmt/925", "fmt/926", "fmt/927", "fmt/928", "fmt/929", "x-fmt/113", "x-fmt/258", "x-fmt/259"]
  wikidata: ["Q29439653"]
  loc: ["fdd000021"]
  dexvert: []
opened_by: "library"
status: researched
needs: ["specification"]
---

# Visio

Drawings from Visio, a program for diagrams. Shapeware brought it out in 1992 and later called itself Visio Corporation. Microsoft bought it in 2000.

## How to recognise it

The oldest drawings start with the text `Visio (TM) Drawi`. Later `.vsd`, `.vss` and `.vst` files are Microsoft Compound Files, which start with `D0 CF 11 E0 A1 B1 1A E1`. `.vdx` files are XML with a `VisioDocument` element, and files from Visio 2013 on are ZIP files.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 2.0 to 4.0 | not found | Old binary `.vsd` | [fmt/1508](https://pronom.nationalarchives.gov.uk/fmt/1508), [fmt/1509](https://pronom.nationalarchives.gov.uk/fmt/1509), [fmt/1510](https://pronom.nationalarchives.gov.uk/fmt/1510) |
| 5.0 | not found | Binary | [x-fmt/113](https://pronom.nationalarchives.gov.uk/x-fmt/113) |
| 2000 | not found | Binary; first released by Visio Corporation | [x-fmt/258](https://pronom.nationalarchives.gov.uk/x-fmt/258) |
| 2002 | not found | Binary | [x-fmt/259](https://pronom.nationalarchives.gov.uk/x-fmt/259) |
| 2003–2010 | 2003 | Binary; the last form of `.vsd` | [fmt/443](https://pronom.nationalarchives.gov.uk/fmt/443) |
| 2003–2010, XML | 2003 | [`.vdx`](../d/datadiagrammingml.md), one plain XML file | [fmt/216](https://pronom.nationalarchives.gov.uk/fmt/216) |
| 2013 and later | 2013 | `.vsdx`, a ZIP of XML files; `.vsdm` can hold macros; `.vstx`, `.vstm`, `.vssx` and `.vssm` are templates and stencils | [fmt/924](https://pronom.nationalarchives.gov.uk/fmt/924), [fmt/927](https://pronom.nationalarchives.gov.uk/fmt/927), [fmt/926](https://pronom.nationalarchives.gov.uk/fmt/926), [fmt/929](https://pronom.nationalarchives.gov.uk/fmt/929), [fmt/925](https://pronom.nationalarchives.gov.uk/fmt/925), [fmt/928](https://pronom.nationalarchives.gov.uk/fmt/928) |
| Any | not given | [fmt/442](https://pronom.nationalarchives.gov.uk/fmt/442) | PRONOM |

## What opens it

| Program | What it does |
|---|---|
| libvisio | a library to read and convert drawings; used by LibreOffice |
| ImageMagick | only by calling LibreOffice |
| Microsoft Visio | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft: Introduction to the Visio file format (.vsdx)](https://learn.microsoft.com/en-us/office/client-developer/visio/introduction-to-the-visio-file-formatvsdx)
- [Microsoft: \[MS-VSDX\]](https://learn.microsoft.com/en-us/openspecs/sharepoint_protocols/ms-vsdx/), the file format for drawings on a web server
- [Visio (official site)](http://office.microsoft.com/en-us/visio/) (not checked)
- [Visio viewer](http://www.microsoft.com/en-us/download/details.aspx?id=35811) (not checked)

## Samples

- [Sample VSD file (2007)](https://www.dan.info/sampledata/visio/VisioTest.vsd)
- [Sample VSS file (2007)](https://www.dan.info/sampledata/visio/VisioTest.vss)
- [Sample VST file (2007)](https://www.dan.info/sampledata/visio/VisioTest.vst)
- [Sample VSD file (2002)](https://www.dan.info/sampledata/visio/Visio2002Test.vsd)
- [Sample VSS file (2002)](https://www.dan.info/sampledata/visio/Visio2002Test.vss)
- [Sample VST file (2002)](https://www.dan.info/sampledata/visio/Visio2002Test.vst)
- [Sample VDX file (2007)](https://www.dan.info/sampledata/visio/VisioTest.vdx)
- [Sample VDX file (2007)](https://www.dan.info/sampledata/visio/VisioTest.vsx)
- [Sample VTX file (2007)](https://www.dan.info/sampledata/visio/VisioTest.vtx)
- [Older Visio Samples](https://github.com/thorsted/pronom-research-week/tree/fe8c1b4d785744833ed45f98ef28ffd7c3d66957/Microsoft%20Visio/Samples)
- Visio Technical 4.0, linked below, has in its folder `SAMPLES` for example `3DBLOCK.VSD` (72,704 bytes), `486DX.VSD` (60,416 bytes), `BASIC35.VSD` (108,544 bytes) and `BLOCK.VSD` (34,304 bytes), and in `INSTALL` the stencils `ASIA.VSS` (192,512 bytes) and `WORLD.VSS` (217,600 bytes)

## Original software

- [Shapeware Visio 2.0](https://archive.org/details/shapeware-visio-v2.0): 29 September 1993, for Windows 3.1, four floppy disks
- [Visio 4.0](https://archive.org/details/visio-4.0-for-windows-visio-1995): 1995, floppy disks
- [Visio Technical 4.0](https://archive.org/details/visio-technical-version-4-1995): 1995, disc image
- [Visio 5.0 Technical, Italian](https://archive.org/details/X05-63693)
- [Visio 5.0 Standard](https://archive.org/details/X05-79491)
- [Visio 2000 Enterprise, service release 1](https://archive.org/details/X06-25067)
- [Visio 2002 Standard](https://archive.org/details/X08-71317)
- [Visio 2003 Professional](https://archive.org/details/X10-14879)

## Related formats

- [DataDiagrammingML](../d/datadiagrammingml.md)

## Technical specification

Since 2013 a drawing is a ZIP file built by the rules of Office Open XML. The parts inside are XML, much like the older `.vdx`. Microsoft has published an introduction to it. No description by Microsoft of the binary `.vsd` was found; the best source for it is libvisio.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Visio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Visio), CC0
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
- [libvisio](https://github.com/LibreOffice/libvisio)
- [Wikipedia: Microsoft Visio](https://en.wikipedia.org/wiki/Microsoft_Visio)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
