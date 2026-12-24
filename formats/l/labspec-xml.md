---
id: labspec-xml
name: "LabSpec XML"
also_known_as: ["Horiba Jobin Yvon XML"]
kinds: ["scientific or geospatial"]
extensions: [".xml"]
mime_types: []
platforms: []
developers: ["Horiba Jobin Yvon"]
first_released: "<=2023"
date_basis: "sourced limit: the release notes of RosettaSciIO, version 0.2, which added a reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# LabSpec XML

Raman and other light spectra saved as XML by LabSpec, the program of Horiba Jobin Yvon. A map has one spectrum for each point of a picture.

## How to recognise it

XML text with the elements `LSX_Tree` and `LSX_Matrix`.

## Versions and variants

The program's own binary files, `.l5s` and `.l6s`, are not read by RosettaSciIO. From LabSpec 6.3 on it can also save HDF5.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/jobinyvon.rst) | reads spectra, lines and maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [jobinyvon.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/jobinyvon.rst), the notes of RosettaSciIO

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From RosettaSciIO's source. No second reader was found.

Items are not named by their element but by an attribute `ID` with a hexadecimal number. The settings are pairs of a name and a value. The axes have the numbers 0x0 for the intensity, 0x1 for the wavelength or energy, 0x2 and 0x3 for x and y of a map. The numbers of an axis are text, separated by blanks. In `LSX_Matrix` each `LSX_Row` is one spectrum, again as text with blanks. The spectra of a map follow each other row after row.

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/CHANGES.rst)
- Layout: [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/jobinyvon/_api.py), the reader
- [jobinyvon.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/jobinyvon.rst)
