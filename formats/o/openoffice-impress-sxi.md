---
id: openoffice-impress-sxi
name: "OpenOffice.org Impress presentation"
also_known_as: ["SXI", "StarOffice Impress presentation"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["sxi", "sti"]
mime_types: ["application/vnd.sun.xml.impress", "application/vnd.sun.xml.impress.template"]
platforms: []
developers: ["Sun Microsystems"]
first_released: "<=2002"
date_basis: "limit: date of the manual, December 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# OpenOffice.org Impress presentation

Slides of OpenOffice.org 1 and StarOffice 6 and 7. The format is one of the OpenOffice.org XML family, from which OpenDocument was made.

## How to recognise it

A ZIP file with `content.xml` and `META-INF/manifest.xml`. The manifest has the type `application/vnd.sun.xml.impress` for the whole file. Templates end in `.sti`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenOffice.org, StarOffice 6 and 7 | make and open the files |
| LibreOffice | opens the files |
| KOffice | opens the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenOffice.org XML File Format, Technical Reference Manual, version 2](https://www.openoffice.org/xml/xml_specification.pdf), Sun Microsystems, December 2002. Its text cannot be copied or searched well.
- [Wikipedia: OpenOffice.org XML](https://en.wikipedia.org/wiki/OpenOffice.org_XML)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SXD](../s/sxd.md): drawings of the same family
- [OpenDocument Presentation](../o/opendocument-presentation.md): the format after it

## Technical specification

From Sun's manual. The files in the ZIP are `content.xml`, `styles.xml`, `meta.xml` and `settings.xml`, and pictures in `Pictures/`. `META-INF/manifest.xml` lists them all with their types. The attribute `office:class` of the root element says that it is a presentation.

- Each slide is a `draw:page` in `office:body`. `draw:master-page-name` is needed and names its `style:master-page`.
- Shapes lie in the page: `draw:rect` and others, with text inside them.
- `presentation:notes` in the page holds the notes.
- `presentation:animations` holds the effects: `presentation:show-shape`, `show-text`, `hide-shape`, `hide-text`, `dim` and `play`.
- The style of the page has the change to the next slide: `presentation:transition-type` (manual, automatic, semi-automatic), `transition-style`, `transition-speed` (slow, medium, fast) and `page-duration`; and `presentation:visibility`.
- `style:presentation-page-layout` has the places for titles and other fields, as `presentation:placeholder` elements. Places and sizes can be in per cent.
- `presentation:settings` tells how the show runs. A `presentation:show` in it has a name and a list of page names with commas.

**Password.** Each file in the ZIP is encrypted on its own. The manifest gives the method for each: Blowfish in CFB mode, a start value of 8 bytes, and a key made with PBKDF2 from a salt of 16 bytes and a number of rounds. Both values are in Base64. The size before encryption is in `manifest:size`. `meta.xml` stays readable.

## Open questions and notes

None recorded yet.

## Sources

- [OpenOffice.org XML File Format, Technical Reference Manual, version 2](https://www.openoffice.org/xml/xml_specification.pdf)
- [Wikipedia: OpenOffice.org XML](https://en.wikipedia.org/wiki/OpenOffice.org_XML)
