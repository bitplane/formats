---
id: niff-navy-image-file-format
name: "NIFF (Navy Image File Format)"
also_known_as: ["CALS Raster Type 3"]
kinds: ["raster"]
extensions: ["nif", "ct3"]
mime_types: []
platforms: []
developers: ["United States Navy"]
first_released: "<=1991"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: "NIFF (Navy Image File Format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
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

| Program | What it does |
|---|---|
| ATIS (closed, old) | the Navy's program for documents and libraries, with a viewer for manuals scanned to this format |

No open program was found.

## Documentation

- MIL-PRF-28002C, appendix A. The [copy on the Navy's website](https://www.navsea.navy.mil/Portals/103/Documents/NSWC_Carderock/28002c.pdf) could not be read, because the site refuses automatic visits
- [MIL-PRF-28002C at EverySpec](https://everyspec.com/MIL-PRF/MIL-PRF-010000-29999/MIL-PRF-28002C_4830/): the standard of 30 September 1997. The page opened, but its link to the PDF gave an error
- [Notice 1 to MIL-PRF-28002C](https://everyspec.com/MIL-PRF/MIL-PRF-010000-29999/MIL-PRF-28002C_NOTICE-1_27383/), 22 April 2010: the standard is no longer for new designs
- [Acquisition guide for electronic manuals](https://archive.org/details/DTIC_ADA376398), US Navy, April 2000: names the four types of the standard and calls NIFF "the Navy derivative" of TIFF
- [Papers of the 28th technical symposium](https://archive.org/details/DTIC_ADA262032) of the Association of Scientists and Engineers, April 1991: one of them tells why the Navy chose scanned pages for its ships' manuals
- [DTIC report ADA272420](https://archive.org/details/DTIC_ADA272420), June 1993: a guide of the Navy that asks for NIFF for scanned pages

## Samples

None recorded yet.

## Original software

The format wasn't made for one program. The Navy read its scanned manuals with ATIS, the Advanced Technical Information System, on ships and on land. No copy of it was found.

## Related formats

- [TIFF](../t/tiff.md): nearly the same layout, with another header
- [CALS raster](../c/cals-raster.md): the other kinds of the standard
- [CCITT Group 4](../c/ccitt-group-4.md): the packing

## Technical specification

According to the wiki, the layout is like TIFF with a different file header and some other differences. The picture has one bit per pixel. It is not packed, or packed with fax Group 4. The standard itself was not read.

## Open questions and notes

- Not the Notation Interchange File Format for music, which is also called NIFF.

## Sources

- Date, as a limit: the symposium of April 1991 (linked above), whose list of abbreviations has the draft
- <https://fileformats.archiveteam.org/wiki/NIFF_%28Navy_Image_File_Format%29>
