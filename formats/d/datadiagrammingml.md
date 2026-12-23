---
id: datadiagrammingml
name: "DataDiagrammingML"
also_known_as: []
kinds: ["vector"]
extensions: ["vdx", "vsx", "vtx"]
mime_types: []
platforms: []
developers: []
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: "DataDiagrammingML"
  pronom: ["fmt/216"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# DataDiagrammingML

DataDiagrammingML is an [XML](https://fileformats.archiveteam.org/wiki/XML)-based format which is one of the formats supported by Microsoft's [Visio](../v/visio.md) vector-graphic diagramming program starting in the 2003 version. This format is officially discontinued as of 2013.

The three varieties were:

- .VDX (XML Drawing)
- .VSX (XML Stencil)
- .VTX (XML Template)

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Microsoft Visio XML Drawing | 2003-2010 | [fmt/216](https://pronom.nationalarchives.gov.uk/fmt/216) |

## What opens it

| Program | What it does |
|---|---|
| libvisio (.vdx) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article (Microsoft Office XML formats)](https://en.wikipedia.org/wiki/Microsoft_Office_XML_formats)
- [XML Reference Schemas (Microsoft download in EXE format)](http://www.microsoft.com/en-us/download/details.aspx?id=101)

## Samples

- [Sample VDX file (2007)](https://www.dan.info/sampledata/visio/VisioTest.vdx)
- [Sample VDX file (2007)](https://www.dan.info/sampledata/visio/VisioTest.vsx)
- [Sample VTX file (2007)](https://www.dan.info/sampledata/visio/VisioTest.vtx)

## Original software

None recorded yet.

## Related formats

- [Visio](../v/visio.md)
- [SpreadsheetML](https://fileformats.archiveteam.org/wiki/SpreadsheetML)
- [WordProcessingML](https://fileformats.archiveteam.org/wiki/WordProcessingML)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DataDiagrammingML>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DataDiagrammingML), CC0
- <https://raw.githubusercontent.com/LibreOffice/libvisio/master/src/lib/VDXParser.cpp>
