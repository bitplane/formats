---
id: opendocument-presentation
name: "OpenDocument Presentation"
also_known_as: ["ODP"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["odp", "fodp", "otp"]
mime_types: ["application/vnd.oasis.opendocument.presentation", "application/vnd.oasis.opendocument.presentation-template"]
platforms: []
developers: ["OASIS"]
first_released: "2005"
date_basis: "year on the ArchiveTeam wiki"
registry_ids:
  just_solve: "OpenDocument Presentation"
  pronom: ["fmt/138 fmt/292 fmt/293"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# OpenDocument Presentation

Slides of LibreOffice Impress and other office programs. It is one of the OpenDocument formats, a family of open standards kept by the group OASIS. A slide is stored like a page of an [OpenDocument Drawing](../o/opendocument-drawing.md).

## How to recognise it

A ZIP file. Its first entry is `mimetype`, not packed, with the text `application/vnd.oasis.opendocument.presentation` at offset 38. Templates end in `.otp`. A `.fodp` file is one plain XML file.

## Versions and variants

| Version | Approved |
|---|---|
| 1.0 | 2005 |
| 1.1 | 2007 |
| 1.2 | 29 September 2011 |
| 1.3 | 27 April 2021 |
| 1.4 | 3 December 2025 |

## What opens it

| Program | What it does |
|---|---|
| LibreOffice | makes and opens the files |
| Others | [Wikipedia has a list](https://en.wikipedia.org/wiki/OpenDocument_software) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenDocument 1.2, part 1](https://docs.oasis-open.org/office/v1.2/os/OpenDocument-v1.2-os-part1.html), OASIS: clauses 3, 10 and 16
- [OpenDocument 1.4](https://docs.oasis-open.org/office/OpenDocument/v1.4/), OASIS
- [History of the standard](https://en.wikipedia.org/wiki/OpenDocument_standardization), Wikipedia
- [ArchiveTeam wiki: OpenDocument Presentation](http://fileformats.archiveteam.org/wiki/OpenDocument_Presentation)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OpenOffice.org Impress presentation](../o/openoffice-impress-sxi.md): the format before it
- [OpenDocument Drawing](../o/opendocument-drawing.md), [OpenDocument Image](../o/opendocument-image.md): the same family

## Technical specification

From OpenDocument 1.2, part 1.

| File in the ZIP | Root element | Contents |
|---|---|---|
| `content.xml` | `office:document-content` | the slides |
| `styles.xml` | `office:document-styles` | styles and master pages |
| `meta.xml` | `office:document-meta` | title, author, dates |
| `settings.xml` | `office:document-settings` | settings of the program |

In the plain XML form all of these are inside one `office:document` element.

The slides are in `office:body`, `office:presentation`. Each slide is a `draw:page`:

- `draw:master-page-name` names the `style:master-page` that lies behind it.
- Lines, boxes, ovals and paths have elements of their own, such as `draw:rect` and `draw:path`.
- `draw:frame` holds a text box (`draw:text-box`), a picture (`draw:image`), a table or an embedded object. It has `svg:x`, `svg:y`, `svg:width` and `svg:height`.
- `presentation:class` on a frame tells its use: `title`, `subtitle`, `outline`, `text`, `graphic`, `object`, `chart`, `table`, `orgchart`, `page`, `notes`, `handout`. On master pages also `header`, `footer`, `date-time`, `page-number`.
- `draw:z-index` gives the order from back to front.
- `presentation:notes` holds the page with the notes.
- Movements are `anim:` elements, or `presentation:animations` in the older way.

A `draw:image` names its file with `xlink:href`. If it has an `office:binary-data` element, that holds the picture in Base64 and the address is ignored. The standard asks for PNG and SVG, but any picture format may be used.

`presentation:settings` tells how the show runs. A `presentation:show` in it has a name and a list of slides, which can leave slides out or repeat them.

## Open questions and notes

None recorded yet.

## Sources

- [OpenDocument 1.2, part 1](https://docs.oasis-open.org/office/v1.2/os/OpenDocument-v1.2-os-part1.html)
- [OpenDocument 1.4](https://docs.oasis-open.org/office/OpenDocument/v1.4/)
- [History of the standard](https://en.wikipedia.org/wiki/OpenDocument_standardization)
- [ArchiveTeam wiki: OpenDocument Presentation](http://fileformats.archiveteam.org/wiki/OpenDocument_Presentation)
