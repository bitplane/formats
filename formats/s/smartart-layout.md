---
id: smartart-layout
name: "SmartArt graphic layout (GLOX)"
also_known_as: ["Microsoft Office SmartArt Graphics Layout"]
kinds: ["vector"]
extensions: ["glox"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "2007"
date_basis: "sourced: [MSDN Magazine, February 2007](https://learn.microsoft.com/en-us/archive/msdn-magazine/2007/february/create-custom-smartart-graphics-for-use-in-the-2007-office-system), Office 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# SmartArt graphic layout (GLOX)

A rule for laying out a SmartArt chart in Microsoft Office: which shapes there are and how they are placed for any number of items. It holds no finished picture.

## How to recognise it

A ZIP file (`PK 03 04`) that holds `diagrams/layout1.xml` and `diagrams/layoutHeader1.xml`.

## Versions and variants

- One kind, since Office 2007.

## What opens it

| Program | What it does |
|---|---|
| Microsoft Office 2007 and later (closed) | shows the layout among its SmartArt graphics |

## Documentation

- [Create custom SmartArt graphics](https://learn.microsoft.com/en-us/archive/msdn-magazine/2007/february/create-custom-smartart-graphics-for-use-in-the-2007-office-system): how to make such a file by hand, from Microsoft
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-g.html)

## Samples

None recorded yet.

## Original software

- [Office Enterprise 2007](https://archive.org/details/X13-54098FI), Microsoft, 2006, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

- Members: `[Content_Types].xml`, `_rels/.rels`, the layout, and a header with its name and description. The article spells the header `layout1header.xml`; the files seen by TrID have `layoutHeader1.xml`.
- The layout has the content type `application/vnd.openxmlformats-officedocument.drawingml.diagramLayout+xml`.
- Office looks for these files in `%APPDATA%\Microsoft\templates\SmartArt Graphics`.

## Open questions and notes

None recorded yet.

## Sources

- [Create custom SmartArt graphics](https://learn.microsoft.com/en-us/archive/msdn-magazine/2007/february/create-custom-smartart-graphics-for-use-in-the-2007-office-system)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-g.html)
