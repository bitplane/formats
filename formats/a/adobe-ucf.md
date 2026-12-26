---
id: adobe-ucf
name: "Adobe Universal Container Format (UCF)"
also_known_as: ["UCF", "DCXUCF"]
kinds: ["document, catalogue or container"]
extensions: ["xd", "dn", "idml", "mars", "xfl"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "specification"]
---

# Adobe Universal Container Format (UCF)

A ZIP archive with a fixed beginning, used by several Adobe programs for their documents. The first entry says in plain text what kind of document it is. The rest is up to the program.

## How to recognise it

| Offset | Size | Value |
|---|---|---|
| 0 | 4 | `PK` 03 04 |
| 18 | 4 | length of the media type |
| 22 | 4 | the same number |
| 30 | 8 | `mimetype` |
| 38 | n | the media type as text |

The table holds because the entry is stored without compression and has no extra field. Adobe's XMP Toolkit takes no file of less than 114 bytes. It allows one line feed at the end of the type.

## Versions and variants

| Media type | Document |
|---|---|
| `application/vnd.adobe.xfl`, `application/vnd.adobe.xfl+zip` | [Flash and Animate document, XML (XFL, ZIP FLA)](../f/flash-xfl.md) |
| `application/vnd.adobe.x-mars`, `application/vnd.adobe.pdfxml` | [PDFXML (Mars)](../p/pdfxml-mars.md) |
| `application/vnd.adobe.indesign-idml-package` | [InDesign Markup Language (IDML)](../i/indesign-idml.md) |
| `application/vnd.adobe.incopy-package`, `application/vnd.adobe.indesign-package` | packages of InCopy and InDesign |
| `vnd.adobe.x-asnd` | Adobe Sound Document |
| `application/vnd.adobe.collage` | Adobe Collage |
| `application/vnd.adobe.ideas` | Adobe Ideas |
| `application/vnd.adobe.proto` | Adobe Proto |
| `application/vnd.adobe.sparkler.project+dcxucf` | [Adobe XD document](../a/adobe-xd.md) |
| `3d/vnd.adobe.dn+dcxucf` | [Adobe Dimension document](../a/adobe-dimension-dn.md) |

These are the types that the XMP Toolkit accepts. It names two more that it leaves out on purpose, the installers of Adobe AIR. The ending `dcxucf` marks a package that has a file `manifest` with a list of its parts in JSON.

## What opens it

| Program | What it does |
|---|---|
| [XMP Toolkit SDK](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/UCF_Handler.cpp) (C++, Adobe) | reads and changes the XMP data; not the document |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [UCF_Handler.cpp](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/UCF_Handler.cpp) in Adobe's XMP Toolkit SDK: a long comment on the layout, and the list of types

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Adobe XD document](../a/adobe-xd.md), [Adobe Dimension document](../a/adobe-dimension-dn.md), [InDesign Markup Language (IDML)](../i/indesign-idml.md), [Flash and Animate document, XML (XFL, ZIP FLA)](../f/flash-xfl.md) and [PDFXML (Mars)](../p/pdfxml-mars.md), documents in this container

## Technical specification

- The first entry is `mimetype`, stored, not encrypted, without extra field.
- XMP data, when there are any, lie in the entry `META-INF/metadata.xml`.
- All else is a plain ZIP archive.

## Open questions and notes

- No reader was looked for that opens the content of Collage, Ideas, Proto or Adobe Sound documents.
- Still to find: which endings the touch programs used
- Still to find: content of Collage, Ideas, Proto and ASND files

## Sources

- Date: no source
- [XMP Toolkit SDK: UCF_Handler.cpp](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/UCF_Handler.cpp)
