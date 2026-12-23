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
status: draft
needs: ["versions", "samples"]
---

# Image Exchange Format

Image Exchange Format is a subformat of [TIFF](../t/tiff.md), intended to be used for the transmission of bi-level images, especially fax images, over the (early) internet. Image Exchange Format is obsolete as a standard, though the format it defines is still a valid TIFF format.

It is defined in RFC 1314 as a subformat of TIFF Class B (which it calls TIFF-B). TIFF Class B is the bi-level TIFF subformat defined in the TIFF 5.0 specification.

It is not to be confused with [Exchangeable image file format](https://fileformats.archiveteam.org/wiki/Exif) (Exif).

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| any TIFF reader with Group 3/4 | decodes the picture: the TIFF class B subset of RFC 1314 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- RFC 1314: A File Format for the Exchange of Images in the Internet
- For the TIFF 5.0 specification, refer to [TIFF](../t/tiff.md).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Image_Exchange_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Image_Exchange_Format), CC0
- <https://www.rfc-editor.org/rfc/rfc1314>
