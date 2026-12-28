---
id: dexis-dex
name: "DEXIS X-ray image (DEX)"
also_known_as: ["DEXview image", "DEXray"]
kinds: ["raster"]
extensions: ["dex"]
mime_types: []
platforms: ["Windows"]
developers: ["Provision Dental Systems"]
first_released: "<=2002"
date_basis: "sourced limit: the manual of Release 5, whose last part is dated September 2002, names the ending"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering", "software that opens it"]
---

# DEXIS X-ray image (DEX)

Dental X-ray pictures of DEXIS, a program for dentists that takes them with a sensor in the mouth. The maker calls the format proprietary and compressed. DEXIS can store its pictures as TIFF or DICOM instead.

## How to recognise it

The ending is `.dex`. The file is a TIFF with the low byte first, so it starts with `49 49 2A 00`. After the data of its small picture stands a block that starts with `DEXIS!`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| DEXIS | the program that makes the pictures; exports TIFF and JPEG |
| DEXview | a small free viewer for Windows; DEXIS could copy it to a disk together with the pictures, or as a set-up program for another computer |
| [dexport](https://github.com/ReaDent/dexport/blob/76854ad6135682b542cccaaf66445afa78eb5969/README.md) (Windows, open source) | turns the pictures into DICOM, JPEG, PNG or TIFF, but only with the DLL files of an installed DEXIS 9 |
| programs for TIFF | only the small grey preview; [preview.py](https://github.com/ReaDent/dexport/blob/76854ad6135682b542cccaaf66445afa78eb5969/src/dexport/preview.py) of dexport reads it with Pillow |

## Documentation

- [Manual of DEXIS Release 5](https://archive.org/details/manual_Dexis_Software_Release_5_Users_Manual): the choice of formats, and DEXview with the ending
- [Manual of DEXIS version 7](https://archive.org/details/manual_Dexis_digital_x-ray_software_version_7_users_manual) (2005): the choice of formats
- [Manual of DEXIS Release 7](https://archive.org/details/manual_Dexis_Software_Release_7_Users_Manual) (copyright 1994 to 2005): DEXIS stores pictures in its own compressed format, as TIFF or as DICOM
- [Having trouble opening .DEX files?](https://www.dentalproductsreport.com/view/having-trouble-opening-dex-files-here-s-some-help), Dental Products Report, 18 May 2015: the files hold dental X-ray pictures, and the maker gives the viewer DEXview away
- [The .DEX file and the data root](https://github.com/ReaDent/dexport/blob/76854ad6135682b542cccaaf66445afa78eb5969/docs/format.md), part of dexport: the container, the tags, and the list files beside the pictures

## Samples

None recorded yet.

## Original software

DEXIS itself was not found. The items of the Internet Archive were searched by title and maker, and the maker's site was looked at.

DEXview, the free viewer, was kept from the maker's site:

- [`DEXview_US.zip`, March 2007](http://web.archive.org/web/20070305052703/http://www.dexis.com:80/_index/img/DEXview_US.zip), 753,174 bytes
- [`DEXview_US.zip`, December 2010](http://web.archive.org/web/20101225050518/http://www.dexis.com/UserFiles/File/sec_support/downloads/DEXview_US.zip), 858,021 bytes

## Related formats

None known.

## Technical specification

The maker calls the format proprietary. The author of dexport describes it from the files of a dental practice, made with DEXIS 9:

- The outside is a TIFF with one page. It shows an uncompressed preview with 8 bits of grey, a quarter as wide and high as the full picture.
- The full picture is in the block that starts with `DEXIS!`. It is packed without loss by a method of DEXIS's own. Its header has a Huffman table with 16 lengths. The method itself isn't described.
- An X-ray has 8 bits per pixel, a photo 24.

DEXIS's own TIFF tags:

| Tag | Content |
|---|---|
| 1792 to 1795 | number, last name, first name and birth date of the patient |
| 1810 | which teeth |
| 1811 | kind of picture |
| 1812 | date and time |
| 1815 | name of the practice |
| 1817 | the device: a sensor, `Video`, `IOC Snapshot`, `imported` or `Clipboard` |
| 2320 | position of the block with the full picture |
| 2339, 2340 | width and height of the full picture |

A file from a practice holds the name and birth date of a patient, so it should not be passed on.

## Open questions and notes

None recorded yet.

## Sources

- [Manual of DEXIS Release 5](https://archive.org/details/manual_Dexis_Software_Release_5_Users_Manual)
- [Manual of DEXIS version 7](https://archive.org/details/manual_Dexis_digital_x-ray_software_version_7_users_manual)
- [Manual of DEXIS Release 7](https://archive.org/details/manual_Dexis_Software_Release_7_Users_Manual)
- [Having trouble opening .DEX files?](https://www.dentalproductsreport.com/view/having-trouble-opening-dex-files-here-s-some-help)
- [The .DEX file and the data root](https://github.com/ReaDent/dexport/blob/76854ad6135682b542cccaaf66445afa78eb5969/docs/format.md) in dexport
