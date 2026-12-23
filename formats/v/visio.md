---
id: visio
name: "Visio"
also_known_as: []
kinds: ["vector"]
extensions: ["vsd", "vss", "vst", "vdx", "vsx", "vtx", "vsdx", "vssx", "vstx", "vsdm", "vssm", "vstm", "vsw", "vsl"]
mime_types: ["application/vnd.visio"]
platforms: []
developers: ["Microsoft"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Visio"
  pronom: ["fmt/442"]
  wikidata: ["Q29439653"]
  loc: ["fdd000021"]
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Visio

Visio is a vector-graphic diagramming program by Microsoft, part of some versions of their Office suite. It was formerly an independent program from Shapeware. (source: <https://en.wikipedia.org/wiki/Microsoft_Visio)>

## How to recognise it

| Format | Version | Ext. | PRONOM |
|---|---|---|---|
| Microsoft Visio | Generic | .vsd | [fmt/442](https://pronom.nationalarchives.gov.uk/fmt/442) |
| Visio Drawing | 2.0 | .vsd | [fmt/1508](https://pronom.nationalarchives.gov.uk/fmt/1508) |
| Visio Drawing | 3.0 | .vsd | [fmt/1509](https://pronom.nationalarchives.gov.uk/fmt/1509) |
| Visio Drawing | 4.0 | .vsd | [fmt/1510](https://pronom.nationalarchives.gov.uk/fmt/1510) |
| Microsoft Visio Drawing | 5.0 | .vsd | [x-fmt/113](https://pronom.nationalarchives.gov.uk/x-fmt/113) |
| Microsoft Visio Drawing | 2000 | .vsd | [x-fmt/258](https://pronom.nationalarchives.gov.uk/x-fmt/258) |
| Microsoft Visio Drawing | 2002 | .vsd | [x-fmt/259](https://pronom.nationalarchives.gov.uk/x-fmt/259) |
| Microsoft Visio Drawing | 2003-2010 | .vsd | [fmt/443](https://pronom.nationalarchives.gov.uk/fmt/443) |
| Microsoft Visio XML Drawing | 2003-2010 | .vdx | [fmt/216](https://pronom.nationalarchives.gov.uk/fmt/216) |
| Microsoft Visio Drawing | 2013 | .vsdx | [fmt/924](https://pronom.nationalarchives.gov.uk/fmt/924) |
| Microsoft Visio Macro-Enabled Drawing | 2013 | .vsdm | [fmt/927](https://pronom.nationalarchives.gov.uk/fmt/927) |
| Microsoft Visio Template | 2013 | .vstx | [fmt/926](https://pronom.nationalarchives.gov.uk/fmt/926) |
| Microsoft Visio Macro-Enabled Template | 2013 | .vstm | [fmt/929](https://pronom.nationalarchives.gov.uk/fmt/929) |
| Microsoft Visio Stencil | 2013 | .vssx | [fmt/925](https://pronom.nationalarchives.gov.uk/fmt/925) |
| Microsoft Visio Macro-Enabled Stencil | 2013 | .vssm | [fmt/928](https://pronom.nationalarchives.gov.uk/fmt/928) |

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Microsoft Visio (generic) | not given | [fmt/442](https://pronom.nationalarchives.gov.uk/fmt/442) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Visio (official site)](http://office.microsoft.com/en-us/visio/)
- [Visio viewer for MSIE](http://www.microsoft.com/en-us/download/details.aspx?id=35811)
- [libvisio: Library to import Visio files](https://wiki.documentfoundation.org/DLP/Libraries/libvisio)

## Documentation

None found yet.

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
- [Older Visio Samples](https://github.com/thorsted/pronom-research-week/tree/master/Microsoft%20Visio/Samples)

## Original software

None recorded yet.

## Related formats

- [DataDiagrammingML](../d/datadiagrammingml.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File versions

#### Proprietary binary

- VSD: Drawing
- VSS: Stencil
- VST: Template

#### DataDiagrammingML (XML)

Main article: [DataDiagrammingML](../d/datadiagrammingml.md)
- VDX: Drawing
- VSX: Stencil
- VTX: Template

#### OPC/XML

- VSDX: Drawing (source: <https://docs.microsoft.com/en-us/office/client-developer/visio/introduction-to-the-visio-file-formatvsdx)>
- VSDM: Drawing, macro-enabled
- VSSX: Stencil
- VSSM: Stencil, macro-enabled
- VSTX: Template
- VSTM: Template, macro-enabled

#### Other

- VSW: Visio Workspace
- VSL: Add-on

## Open questions and notes

- ImageMagick only calls LibreOffice as an outside program

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Visio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Visio), CC0
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
