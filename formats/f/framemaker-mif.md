---
id: framemaker-mif
name: "Maker Interchange Format (MIF)"
also_known_as: ["MIF", "FrameMaker Interchange Format"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["mif"]
mime_types: ["application/vnd.mif"]
platforms: ["Unix", "Classic Mac OS", "Windows"]
developers: ["Frame Technology", "Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: "http://fileformats.archiveteam.org/wiki/Maker_Interchange_Format"
  pronom: ["x-fmt/162"]
  wikidata: []
  loc: []
  dexvert: ["text/makerInterchangeFormat"]
opened_by: "original software"
status: researched
needs: ["date", "second reader"]
---

# Maker Interchange Format (MIF)

The text form of a FrameMaker document. It holds everything that the binary file holds: text, styles, page layout and drawings. Other programs write it to hand documents or pictures to FrameMaker.

## How to recognise it

Text that starts with `<MIFFile ` for a document or `<Book ` for a book.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FrameMaker (closed) | reads and writes it |

## Documentation

- [MIF Reference](http://help.adobe.com/en_US/framemaker/mifreference/mifref.pdf), Adobe: the full description, edition for FrameMaker 11
- [Maker Interchange Format](http://fileformats.archiveteam.org/wiki/Maker_Interchange_Format) on the file formats wiki

## Samples

- [Samples for dexvert](http://sembiance.com/fileFormatSamples/text/makerInterchangeFormat) (not opened)

## Original software

- [FrameMaker 5](https://archive.org/details/framemaker-5), Adobe, May 1996, for the Mac
- [FrameMaker 5.0](https://archive.org/details/framemaker-5-unix), for HP-UX and Solaris
- [FrameMaker 6](https://archive.org/details/adobe-framemaker-6-unix-2000), Adobe, 2000, for Unix

None of them was opened for this page.

## Related formats

- [FrameMaker (FM, BOOK)](../f/framemaker.md): the binary form
- [MapInfo Interchange Format](../m/mapinfo-mif-mid.md), [MRtrix image](../m/mrtrix-image.md) and [MIFF](../m/miff.md) use the same letters for something else

## Technical specification

Statements stand in angle brackets, a name first and then a value or more statements. Only the first one is required; FrameMaker fills in the rest with its own defaults. Without it, the file is read as plain text. A document is written in a fixed order: units, colours and styles first, then the page layout, then tables, pages and the text. Adobe's MIF Reference describes every statement.

## Open questions and notes

- The year of the first version was not found.

## Sources

- Date: no source
- [MIF Reference](http://help.adobe.com/en_US/framemaker/mifreference/mifref.pdf)
- [Maker Interchange Format](http://fileformats.archiveteam.org/wiki/Maker_Interchange_Format)
