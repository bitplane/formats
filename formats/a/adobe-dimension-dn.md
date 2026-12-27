---
id: adobe-dimension-dn
name: "Adobe Dimension document"
also_known_as: ["DN", "Project Felix document"]
kinds: ["3D model or scene", "document, catalogue or container"]
extensions: ["dn"]
mime_types: ["model/vnd.adobe.dn+dcxucf", "3d/vnd.adobe.dn+dcxucf", "3D/vnd.adobe.dn+dcx"]
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: "2016"
date_basis: "[Just Solve](http://fileformats.archiveteam.org/wiki/Adobe_Dimension): the program was first released in 2016 under the name Project Felix"
registry_ids:
  just_solve: "Adobe_Dimension"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "specification"]
---

# Adobe Dimension document

Adobe Dimension places 3D models on a picture and renders the result. It began as Project Felix. A document is a ZIP archive with a manifest and the parts of the scene. Adobe calls this kind of package a DCX snapshot in UCF, its Universal Container Format. The older program [Adobe Dimensions](../a/adobe-dimensions-dim.md) has a quite different format.

## How to recognise it

Adobe's own XMP library knows such a file by its first entry ([source](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/UCF_Handler.cpp)):

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PK` 03 04, as in every ZIP archive |
| 4 | 14 | the usual fields of a ZIP entry |
| 18 | 4 | compressed length of the first entry |
| 22 | 4 | its full length, the same number, because this entry is not compressed |
| 26 | 4 | lengths of the name and the extra field |
| 30 | 8 | the name `mimetype` |
| 38 | ? | the media type; for Dimension `3d/vnd.adobe.dn+dcxucf` |

Numbers are little-endian. The library also accepts a line feed after the media type. It takes for granted that this entry has no extra field.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Adobe Dimension | the program itself |
| Adobe Substance 3D Stager (closed) | opens Dimension files, according to [Adobe](https://community.adobe.com/t5/dimension/introducing-adobe-substance-3d-stager-and-dimension-update/m-p/12211369) |
| Adobe XMP Toolkit (open source) | reads and writes only the metadata in `META-INF/metadata.xml` |
| any ZIP program | takes the package apart |

No program with public source that reads the scene was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Adobe's XMP Toolkit, handler for UCF packages](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/UCF_Handler.cpp)
- [Adobe's glossary for Creative Cloud Libraries](https://developer.adobe.com/creative-cloud-libraries/docs/integrate/references/glossary/): what a composite, a component, a manifest and a snapshot are
- [Just Solve: Adobe Dimension](http://fileformats.archiveteam.org/wiki/Adobe_Dimension)

## Samples

None recorded yet.

## Original software

- [Adobe Dimension CC 2018](https://archive.org/details/adobe-dimension-cc-2018) for macOS, 1.4 GB. The item calls it the official trial
- Adobe still offers the program to subscribers. According to [Wikipedia](https://en.wikipedia.org/wiki/Adobe_Dimension), version 4.1.8 of March 2026 is the newest

It was not opened for this page.

## Related formats

- [Adobe Dimensions](../a/adobe-dimensions-dim.md): the older program with nearly the same name
- [Adobe Aero experience](../a/adobe-aero-real.md): a package whose media type has the same ending

## Technical specification

After Adobe's glossary, a snapshot contains:

| Part | Contents |
|---|---|
| file with the media type | named `mimetype`, first in the archive and not compressed |
| manifest | the structure of the document, with a reference to every component; the file has no ending |
| components | the files of the document in their folders, under their full paths |

Metadata in XMP can stand in `META-INF/metadata.xml`. Which components a Dimension document has, and what is in them, is not described in the sources we opened.

## Open questions and notes

- The sources write the media type in three ways: `model/vnd.adobe.dn+dcxucf` and `3D/vnd.adobe.dn+dcx` in Just Solve, `3d/vnd.adobe.dn+dcxucf` in Adobe's library. The last one is what the library compares with the file.
- Just Solve links registrations of the first two types at IANA. Neither address existed when we looked.
- Adobe's help pages list the formats that Dimension takes in and gives out. They refuse automatic readers and were not opened for this page.
- Wikipedia names 28 March 2017 as the start of Project Felix and 18 October 2017 as the release under the name Dimension. Just Solve says 2016.

## Sources

- [Wikipedia: Adobe Dimension](https://en.wikipedia.org/wiki/Adobe_Dimension)
- [Adobe's XMP Toolkit, handler for UCF packages](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/UCF_Handler.cpp)
- [Adobe's glossary for Creative Cloud Libraries](https://developer.adobe.com/creative-cloud-libraries/docs/integrate/references/glossary/)
- [Just Solve: Adobe Dimension](http://fileformats.archiveteam.org/wiki/Adobe_Dimension)
- [Adobe: Substance 3D Stager and Dimension update](https://community.adobe.com/t5/dimension/introducing-adobe-substance-3d-stager-and-dimension-update/m-p/12211369), June 2021
