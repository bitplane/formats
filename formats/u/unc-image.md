---
id: unc-image
name: "UNC image"
also_known_as: ["/usr/image format", "libim image", "unclib image"]
kinds: ["scientific or geospatial"]
extensions: ["unc"]
mime_types: []
platforms: []
developers: ["University of North Carolina at Chapel Hill"]
first_released: "1981"
date_basis: "year in which the libim library began, says the report of 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader"]
---

# UNC image

Image format of the computer science department of the University of North Carolina, used for medical pictures with any number of dimensions. There are two generations: a simple one of 1981 and a new one of about 1992, made together with the University of Utrecht.

## How to recognise it

- A new-style image starts with three zero bytes and a fourth byte of flags. A version of four single bytes follows.
- The mark of the old style isn't known.

## Versions and variants

- **Old**: pixels and a few fields in one file, written by the library `libim.a`. The report says that it depends on the byte order of the machine and has no compression.
- **New**: header, any number of pictures, optional compression, one file or two.
- **University College London's version**: the old format with added fields for scan data, says a [question on ITK's forum](https://discourse.itk.org/t/unc-formatted-image/657) that quotes the manual of the program Jim.

## What opens it

| Program | What it does |
|---|---|
| [UNC plug-ins for ImageJ](https://imagej.net/ij/plugins/unc.html) | Open and save UNC images. They need a file from the commercial program Jim |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Comprehensive C++ I/O Libraries Supporting Image Processing in a University Research Environment](https://techreports.cs.unc.edu/papers/92-002.pdf), report 92-002 by Gash, Appelman and Zuiderveld; its appendix gives the build of the new format
- [UNC plug-ins for ImageJ](https://imagej.net/ij/plugins/unc.html), by Jonathan Jackson

## Samples

None recorded yet.

## Original software

- The /usr/image programs, about 100 tools for Unix

## Related formats

- [ACR-NEMA 1.0 / 2.0](../a/acr-nema-1-0-2-0.md): the source of the numbering of the new header's fields

## Technical specification

This is the new format, as the report's appendix has it.

| Part | Content |
| --- | --- |
| Start | 0, 0, 0 and a byte of flags. The first 0 says that this is an image and not a reference to one |
| Version | 4 bytes, one number each |
| Addresses | Address and length of the header, address and length of its overflow, 4 bytes each |
| Dictionaries | Up to three, for the site, the group and the user; normally left out |
| Header | The fields, with reserve space if wanted |
| Picture | Blocks of pixels or overlays, with optional gaps |
| Overflow | The rest of the header if it didn't fit |

The byte of flags says which of these parts exist. How its bits are used isn't in the report.

A pair of files is possible too. The first then ends after the header and has no overflow; the second holds only the picture part.

The header is written in Sun's XDR form, so its numbers have 4 bytes, high byte first. It is a count of fields, then the fields. Each begins with a group and an element number, as in ACR-NEMA. Three kinds of field exist: one value for all pictures; a list of picture number and value; or the same list with a default value. A dictionary says which kind belongs to which number.

Pixels can be raw, in XDR form or run-length compressed. A picture can be cut into several blocks.

## Open questions and notes

- The report promises the full grammar in a later one, which wasn't found.
- The numbers of the header fields and the run-length code aren't described in the report, so the new format can't be read from it alone.
- The layout of the old format was not found.

## Sources

- [Comprehensive C++ I/O Libraries Supporting Image Processing in a University Research Environment](https://techreports.cs.unc.edu/papers/92-002.pdf)
- [UNC plug-ins for ImageJ](https://imagej.net/ij/plugins/unc.html)
