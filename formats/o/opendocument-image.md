---
id: opendocument-image
name: "OpenDocument Image"
also_known_as: ["ODI"]
kinds: ["document, catalogue or container"]
extensions: ["odi"]
mime_types: ["application/vnd.oasis.opendocument.image", "application/vnd.oasis.opendocument.image-template"]
platforms: []
developers: ["OASIS"]
first_released: "2005"
date_basis: "sourced; the year of the standard"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: []
---

# OpenDocument Image

The member of the OpenDocument family for a single picture. The standard defines it next to text documents, tables and [drawings](../o/opendocument-drawing.md).

## How to recognise it

A ZIP file with an entry `mimetype` that contains `application/vnd.oasis.opendocument.image`. The extension is `.odi`.

## Versions and variants

There is a kind for templates, with `-template` at the end of the MIME type. It is also allowed as one XML file without the ZIP.

## What opens it

No open reader was found.

## Documentation

- [OpenDocument 1.2, part 1](https://docs.oasis-open.org/office/v1.2/OpenDocument-v1.2-part1.html), sections 2.2.8 and 3.9

## Samples

- [`OdfImageDocument.odi`](https://github.com/apache/odftoolkit/blob/99975f3be40fc1c428167a3db7a9a63038acfa9f/odfdom/src/main/resources/OdfImageDocument.odi) (5,600 bytes), the empty document from which the ODF Toolkit makes new ones

## Original software

None found yet.

## Related formats

- [OpenDocument Drawing](../o/opendocument-drawing.md)

## Technical specification

The body has one `office:image` element. In it is one frame, `draw:frame`, with exactly one picture, `draw:image`. The picture itself is a normal picture file in the ZIP.

## Open questions and notes

None recorded yet.

## Sources

- Date: [OpenDocument Drawing](../o/opendocument-drawing.md) (OpenDocument 1.0 is from 2005)
- <https://docs.oasis-open.org/office/v1.2/OpenDocument-v1.2-part1.html>
- <https://en.wikipedia.org/wiki/OpenDocument_technical_specification>, for the extension
