---
id: vml
name: "VML"
also_known_as: ["Vector Markup Language"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: []
developers: ["Microsoft", "Macromedia", "Autodesk", "Hewlett-Packard", "Visio"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "VML"
  pronom: ["fmt/583"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# VML

Vector drawings written as XML, mostly inside web pages. Microsoft and four other companies proposed it to the W3C in 1998. SVG was chosen instead, but Microsoft Office went on using VML.

## How to recognise it

It has no file type of its own. Look for the name `urn:schemas-microsoft-com:vml` in the text; PRONOM uses `xmlns:v="urn:schemas-microsoft-com:vml"`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| W3C note | 13 May 1998 | The first public draft | [W3C](https://www.w3.org/TR/1998/NOTE-VML-19980513) |
| Office Open XML | 2006 | Part 4 of ECMA-376; for old documents only | [Wikipedia](https://en.wikipedia.org/wiki/Vector_Markup_Language) |
| Any | not given | [fmt/583](https://pronom.nationalarchives.gov.uk/fmt/583) | PRONOM |

## What opens it

| Program | What it does |
|---|---|
| LibreOffice | reads the drawings in Office documents |
| Internet Explorer 5 to 9 | showed it in web pages; version 10 only in its old modes |
| Microsoft Office | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ECMA-376](https://ecma-international.org/publications-and-standards/standards/ecma-376/), free to download
- <http://www.w3.org/TR/NOTE-VML>
- ISO/IEC 29500

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Vector_Markup_Language)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SVG](../s/scalable-vector-graphics.md): what the W3C made after VML and a rival proposal

## Technical specification

A drawing is made of shapes such as `v:rect`, `v:oval` and `v:line`, and of `v:shape`, whose outline is given by a path of short commands. Shapes can be put in groups, and a `v:shapetype` can be used again and again. Place and size come from the style sheet rules of the page.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.w3.org/TR/1998/NOTE-VML-19980513>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VML), CC0
- <https://raw.githubusercontent.com/LibreOffice/core/master/oox/source/vml/vmldrawing.cxx>
- [Wikipedia: Vector Markup Language](https://en.wikipedia.org/wiki/Vector_Markup_Language)
