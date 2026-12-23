---
id: xps-openxps
name: "XPS / OpenXPS"
also_known_as: []
kinds: ["vector"]
extensions: ["xps", "oxps"]
mime_types: []
platforms: []
developers: ["Microsoft", "Ecma International"]
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# XPS / OpenXPS

A format by Microsoft for finished pages, made for printing and viewing. It does much the same job as PDF.

## How to recognise it

A ZIP file with the extension `.xps` or `.oxps`.

## Versions and variants

| Name | Extension | Date | Source |
|---|---|---|---|
| XPS | `.xps` | October 2006 | [Wikipedia](https://en.wikipedia.org/wiki/Open_XML_Paper_Specification) |
| OpenXPS | `.oxps` | June 2009 | [ECMA-388](https://ecma-international.org/publications-and-standards/standards/ecma-388/) |

The two are not compatible. Windows writes OpenXPS since Windows 8.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ECMA-388: OpenXPS](https://ecma-international.org/publications-and-standards/standards/ecma-388/), first edition, June 2009
- [Wikipedia: Open XML Paper Specification](https://en.wikipedia.org/wiki/Open_XML_Paper_Specification)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PDF](../p/pdf.md)
- [JPEG XR](../j/jpeg-xr.md): one of the picture formats inside

## Technical specification

A ZIP file with XML files inside, one for each page. The XML describes text and shapes, and is a smaller form of XAML. Fonts and pictures are separate files inside the ZIP file. Pictures can be [JPEG](../j/jpeg.md), [PNG](../p/png.md), [TIFF](../t/tiff.md) or JPEG XR.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Open_XML_Paper_Specification>
- <https://ecma-international.org/publications-and-standards/standards/ecma-388/>
