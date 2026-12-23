---
id: opendocument-drawing
name: "OpenDocument Drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["odg", "fodg", "otg"]
mime_types: ["application/vnd.oasis.opendocument.graphics", "application/vnd.oasis.opendocument.graphics-template"]
platforms: []
developers: ["OASIS"]
first_released: "2005"
date_basis: "sourced"
registry_ids:
  just_solve: "OpenDocument Drawing"
  pronom: ["fmt/139", "fmt/296", "fmt/297"]
  wikidata: []
  loc: ["fdd000436"]
  dexvert: ["odg"]
opened_by: "library"
status: researched
needs: []
---

# OpenDocument Drawing

Vector drawings from office programs such as LibreOffice Draw. It is one of the OpenDocument formats, a family of open standards kept by the group OASIS.

## How to recognise it

OpenDocument Drawing files usually use [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) as a container format. In that case, the ASCII string "`application/vnd.oasis.opendocument.graphics`" appears at offset 38.

Names other tools give it: `ZIP Format`, `ZIP compressed achive`, `Zip archive`, `OpenDocument Drawing Zip`, `OpenDocument Graphics document`, `OpenDocument Drawing Template`, `OpenDocument Drawing`, `OpenDocument Graphics Template`, `application/vnd.oasis.opendocument.graphics`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 1 May 2005 | First standard; ISO/IEC 26300 in 2006 | [Wikipedia](https://en.wikipedia.org/wiki/OpenDocument_standardization), [PRONOM fmt/139](https://pronom.nationalarchives.gov.uk/fmt/139) |
| 1.1 | 1 February 2007 | Changes to help people with disabilities | [Wikipedia](https://en.wikipedia.org/wiki/OpenDocument), [PRONOM fmt/296](https://pronom.nationalarchives.gov.uk/fmt/296) |
| 1.2 | files dated 29 September 2011 | For drawings only small changes, with two new attributes | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000436.shtml), [OASIS](https://docs.oasis-open.org/office/v1.2/), [PRONOM fmt/297](https://pronom.nationalarchives.gov.uk/fmt/297) |
| 1.3 | files dated 27 April 2021 | For drawings mainly corrections | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000436.shtml), [OASIS](https://docs.oasis-open.org/office/OpenDocument/v1.3/) |
| 1.4 | files dated 6 October 2025 | not looked up | [OASIS](https://docs.oasis-open.org/office/OpenDocument/v1.4/) |

## What opens it

| Program | What it does |
|---|---|
| LibreOffice | reads and writes; dexvert uses it to convert |
| ImageMagick | reads, by calling LibreOffice |
| Others | [Wikipedia has a list](https://en.wikipedia.org/wiki/OpenDocument_software) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenDocument 1.4](https://docs.oasis-open.org/office/OpenDocument/v1.4/), [1.3](https://docs.oasis-open.org/office/OpenDocument/v1.3/) and [1.2](https://docs.oasis-open.org/office/v1.2/), OASIS
- [OpenDocument 1.0](http://www.oasis-open.org/committees/download.php/12572/OpenDocument-v1.0-os.pdf), OASIS
- [OpenDocument Drawing 1.2](https://www.loc.gov/preservation/digital/formats/fdd/fdd000436.shtml), Library of Congress

## Samples

- [dexvert samples: odg](https://sembiance.com/fileFormatSamples/image/odg/)

## Original software

None recorded yet.

## Related formats

- `.otg` is a template, and `.fodg` is the drawing as one plain XML file
- OpenDocument Image, `.odi`: another format in the family, for one picture
- [OpenDocument Image](../o/opendocument-image.md): the member of the family for single pictures

## Technical specification

A `.odg` file is a ZIP file with XML files and the pictures they use. The main part of the drawing standard is in clause 10 of part 3 of OpenDocument 1.3.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/OpenDocument>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OpenDocument_Drawing), CC0
- [dexvert: `src/format/image/odg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/odg.js)
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
- <https://en.wikipedia.org/wiki/OpenDocument_standardization>
- <https://docs.oasis-open.org/office/OpenDocument/v1.4/>
- <https://docs.oasis-open.org/office/OpenDocument/v1.3/>
- <https://docs.oasis-open.org/office/v1.2/>
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000436.shtml>
