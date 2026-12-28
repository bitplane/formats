---
id: windows-scrap
name: "Windows scrap file"
also_known_as: ["Shell scrap object", "SHS"]
kinds: ["document, catalogue or container"]
extensions: ["shs"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1995"
date_basis: "sourced limit: Windows 95 is the first Windows that supports the files"
registry_ids:
  just_solve: "SHS"
  pronom: ["fmt/1303"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples"]
---

# Windows scrap file

A piece of a document that was dragged onto the desktop or into a folder of Windows. It can hold a picture, a drawing, text or a part of a table. Windows Vista and later no longer support it.

## How to recognise it

The file is an OLE compound file, the container that older Microsoft Office documents use. In most cases it has a stream named `ITEM000FMT` with the bytes `02 00 23 33`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Microsoft Office, up to 2007 | takes a scrap back into a document by dragging |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SHS](http://fileformats.archiveteam.org/wiki/SHS) in the File Formats Wiki

## Samples

None recorded yet.

## Original software

Windows before Windows Vista made the files when part of a document was dragged out of a program.

## Related formats

None known.

## Technical specification

An OLE compound file is a small file system within a file. The parts of the scrap are its streams.

The names of the streams other than `ITEM000FMT` are not listed in the sources that were opened.

## Open questions and notes

- Scrap files were counted as a security risk.
- What Microsoft wrote about the files was not opened for this page.
- Still to find: names of the other streams

## Sources

- Date: [Shell Scrap Object File](https://en.wikipedia.org/wiki/Shell_Scrap_Object_File), Wikipedia
- [SHS, File Formats Wiki](http://fileformats.archiveteam.org/wiki/SHS)
- [PRONOM, fmt/1303](https://pronom.nationalarchives.gov.uk/fmt/1303.xml)
