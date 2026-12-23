---
id: niff-navy-image-file-format
name: "NIFF (Navy Image File Format)"
also_known_as: ["CALS Raster Type 3"]
kinds: ["raster"]
extensions: ["nif", "ct3"]
mime_types: []
platforms: []
developers: ["United States Navy"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NIFF (Navy Image File Format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "samples", "original software", "reverse engineering"]
---

# NIFF (Navy Image File Format)

A format of the US Navy for scanned drawings and pages in black and white. It is a changed form of [TIFF](../t/tiff.md), and the American CALS standard for technical documents uses it as its raster type 3.

## How to recognise it

Begins with `49 49 4E 31` (the text `IIN1`). The wiki gives the extensions `.nif` and `.ct3`.

## Versions and variants

None recorded yet.

## What opens it

No program that opens it was found.

## Documentation

- MIL-PRF-28002C, appendix A. The [copy on the Navy's website](https://www.navsea.navy.mil/Portals/103/Documents/NSWC_Carderock/28002c.pdf) could not be read, because the site refuses automatic visits

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): nearly the same layout, with another header
- [CALS raster](../c/cals-raster.md): the other kinds of the standard
- [CCITT Group 4](../c/ccitt-group-4.md): the packing

## Technical specification

According to the wiki, the layout is like TIFF with a different file header and some other differences. The picture has one bit per pixel. It is not packed, or packed with fax Group 4. The standard itself was not read.

## Open questions and notes

- Not the Notation Interchange File Format for music, which is also called NIFF.

## Sources

- Date: no source
- <https://fileformats.archiveteam.org/wiki/NIFF_%28Navy_Image_File_Format%29>
