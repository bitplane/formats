---
id: datadiagrammingml
name: "DataDiagrammingML"
also_known_as: ["DatadiagramML", "XML for Visio"]
kinds: ["vector"]
extensions: ["vdx", "vsx", "vtx"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "DataDiagrammingML"
  pronom: ["fmt/216"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# DataDiagrammingML

DatadiagramML is an XML form of Microsoft [Visio](../v/visio.md) drawings. It holds the same data as Visio's binary files: `.vdx` for drawings, `.vsx` for stencils and `.vtx` for templates. Microsoft first called it "XML for Visio".

## How to recognise it

Text starting with an XML declaration, followed shortly by a `<VisioDocument` element.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Visio 2002 | 2001 | XML format first supported, as "XML for Visio" | [Microsoft](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2010/ff768582(v=office.14)) |
| Visio 2003 to 2010 | 2003 on | called DatadiagramML in documents from Visio 2007 on | Microsoft; PRONOM [fmt/216](https://pronom.nationalarchives.gov.uk/fmt/216) |
| Visio 2013 | 2013 | discontinued | ArchiveTeam wiki |

## What opens it

| Program | What it does |
|---|---|
| Microsoft Visio 2002 to 2010 | original program: reads and writes |
| libvisio (`.vdx`) | decodes the picture; a library for reading and converting Visio drawings |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article (Microsoft Office XML formats)](https://en.wikipedia.org/wiki/Microsoft_Office_XML_formats)
- [XML Reference Schemas (Microsoft download in EXE format)](http://www.microsoft.com/en-us/download/details.aspx?id=101)

- [Overview of DatadiagramML](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2010/ff768582(v=office.14)) (Microsoft, for Visio 2010)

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

One XML document whose top element is `VisioDocument`. Element names mostly follow the cells of Visio's ShapeSheet and the properties of its object model, so the ShapeSheet reference also helps to explain the file. Microsoft's schema reference lists the elements.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DataDiagrammingML), CC0
- <https://raw.githubusercontent.com/LibreOffice/libvisio/master/src/lib/VDXParser.cpp>
- Date: support began with Visio 2002, [Overview of DatadiagramML](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2010/ff768582(v=office.14)); add-ons for that version were out by July 2001, [Wikipedia: Microsoft Visio](https://en.wikipedia.org/wiki/Microsoft_Visio)
- [libvisio README](https://raw.githubusercontent.com/LibreOffice/libvisio/master/README)
- PRONOM [fmt/216](https://pronom.nationalarchives.gov.uk/fmt/216) (signature)
