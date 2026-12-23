---
id: image-exchange-format
name: "Image Exchange Format"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: ["image/ief"]
platforms: []
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Image Exchange Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Image Exchange Format

Image Exchange Format is a set of rules for sending black-and-white pictures, mostly faxes, over the early internet. The files are ordinary [TIFF](../t/tiff.md) files with fewer choices. It was published as RFC 1314 in April 1992. It is not the Exif format of cameras.

## How to recognise it

A [TIFF](../t/tiff.md) file; MIME type `image/ief`. There is no other mark.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| programs that read TIFF with Group 3 and Group 4 fax packing | should read it, because it is a kind of TIFF; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 1314](https://www.rfc-editor.org/rfc/rfc1314): the standard

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

- [TIFF](../t/tiff.md): the main format

## Technical specification

From RFC 1314: a TIFF file of class B, with one or more pages. It allows the sizes of fax machines, or 300, 400 or 600 dots per inch.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RFC 1314](https://www.rfc-editor.org/rfc/rfc1314) (April 1992)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Image_Exchange_Format), CC0
- <https://www.rfc-editor.org/rfc/rfc1314>
