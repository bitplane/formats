---
id: tiff-class-f
name: "TIFF Class F (TIFF-F)"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["tif"]
mime_types: []
platforms: []
developers: ["Joe Campbell (Cygnet Technologies)"]
first_released: "<=1990"
date_basis: "sourced limit: revised specification of April 1990"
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

# TIFF Class F (TIFF-F)

A set of rules for storing faxes as [TIFF](../t/tiff.md) files. Joe Campbell of Cygnet Technologies led the first version.

## How to recognise it

A TIFF file with black and white pages of 1728 pixels or more, packed for fax.

## Versions and variants

| Version | Date | Source |
|---|---|---|
| Class F, revised | April 1990 | [specification](https://cool.culturalheritage.org/bytopic/imaging/std/tiff-f.html) |
| F profile | March 1998 | [RFC 2306](https://www.rfc-editor.org/rfc/rfc2306) |
| Profile F of [TIFF-FX](../t/tiff-fx.md) | 2005 | [RFC 3949](https://www.rfc-editor.org/rfc/rfc3949) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TIFF Class F specification](https://cool.culturalheritage.org/bytopic/imaging/std/tiff-f.html) (1990)
- [RFC 2306](https://www.rfc-editor.org/rfc/rfc2306): the first formal description (1998)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md)
- [TIFF-FX](../t/tiff-fx.md): includes these files as one of its kinds
- [CCITT Group 3](../c/ccitt-group-3.md): the packing inside

## Technical specification

The 1990 rules ask for packing 3 (Group 3 fax in one direction), with each line ending on a full byte. The vertical resolution is 98 or 196 dots per inch. Every page needs a page number, also when there is only one.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://cool.culturalheritage.org/bytopic/imaging/std/tiff-f.html>
- <https://www.rfc-editor.org/rfc/rfc2306.txt>
- <https://cool.culturalheritage.org/bytopic/imaging/std/tiff-f.html>
