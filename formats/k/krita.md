---
id: krita
name: "Krita"
also_known_as: []
kinds: ["raster"]
extensions: ["kra"]
mime_types: ["application/x-krita"]
platforms: []
developers: ["Krita Foundation"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "Krita"
  pronom: ["fmt/999"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Krita

Krita is an open source graphics editor. It has a native layered raster graphics format called .kra or Krita document. The format uses a [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) container, and appears to be similar to [OpenRaster](../o/openraster.md).

## How to recognise it

Similar to OpenRaster, one of the files in the ZIP container is named "`mimetype`", and its contents are the ASCII string "`application/x-krita`". Ideally, that's the first file in the container, and it's stored without compression. This means that, because of the way ZIP works, Krita documents should have "`mimetypeapplication/x-krita`" at offset 30, but we've observed some that lack this signature.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Krita Document Format | not given | [fmt/999](https://pronom.nationalarchives.gov.uk/fmt/999) |

## What opens it

| Program | What it does |
|---|---|
| Krita / KImageFormats | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Krita website](https://krita.org/)
  - [Krita History](https://krita.org/about/history/)
  - [KRITA Documentation: *.kra](https://docs.krita.org/*.kra) - Very minimal information about the .kra format
- [Krita](https://en.wikipedia.org/wiki/Krita)

## Samples

- <https://github.com/KDE/krita/tree/master/krita/data/templates/> .../*.kra

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Krita>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Krita), CC0
- `sources/p2/kimageformats.md` (survey file; public link needed)
