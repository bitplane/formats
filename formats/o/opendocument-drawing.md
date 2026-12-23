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
status: draft
needs: ["versions"]
---

# OpenDocument Drawing

OpenDocument Drawing (also known as ODF Drawing, OpenDocument Graphics, or ODG) is a vector graphics format intended for use with office applications. See [OpenDocument](https://fileformats.archiveteam.org/wiki/OpenDocument) for more information.

## How to recognise it

OpenDocument Drawing files usually use [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) as a container format. In that case, the ASCII string "`application/vnd.oasis.opendocument.graphics`" appears at offset 38.

Names other tools give it: `ZIP Format`, `ZIP compressed achive`, `Zip archive`, `OpenDocument Drawing Zip`, `OpenDocument Graphics document`, `OpenDocument Drawing Template`, `OpenDocument Drawing`, `OpenDocument Graphics Template`, `application/vnd.oasis.opendocument.graphics`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| OpenDocument Graphics | 1.0 | [fmt/139](https://pronom.nationalarchives.gov.uk/fmt/139) |
| OpenDocument Graphics | 1.1 | [fmt/296](https://pronom.nationalarchives.gov.uk/fmt/296) |
| OpenDocument Graphics | 1.2 | [fmt/297](https://pronom.nationalarchives.gov.uk/fmt/297) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| soffice | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [OpenDocument](https://fileformats.archiveteam.org/wiki/OpenDocument)
- [OpenDocument software](https://en.wikipedia.org/wiki/OpenDocument_software)

## Documentation

- [Official OpenDocument 1.0 spec](http://www.oasis-open.org/committees/download.php/12572/OpenDocument-v1.0-os.pdf)
- [Official OpenDocument 1.1 spec](https://www.oasis-open.org/standards#opendocumentv1.1)
- [Official OpenDocument 1.2 spec](https://www.oasis-open.org/standards#opendocumentv1.2)

## Samples

- [dexvert samples: odg](https://sembiance.com/fileFormatSamples/image/odg/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

OpenDocument Drawing is distinct from the somewhat-mysterious format named [OpenDocument Image](https://fileformats.archiveteam.org/wiki/OpenDocument_Image).

## Open questions and notes

- ImageMagick only calls LibreOffice as an outside program

## Sources

- Date: <https://en.wikipedia.org/wiki/OpenDocument>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OpenDocument_Drawing), CC0
- [dexvert: `src/format/image/odg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/odg.js)
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
