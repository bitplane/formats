---
id: spi-standard-product-interconnect
name: "SPI (Standard Product Interconnect)"
also_known_as: ["Standard Product Interconnect"]
kinds: ["scientific or geospatial"]
extensions: ["ani"]
mime_types: []
platforms: []
developers: ["Siemens", "Philips"]
first_released: "~1987"
date_basis: "the FAQ says \"since 1987 or so\", from hearsay"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
---

# SPI (Standard Product Interconnect)

SPI is a way of storing scanner pictures that Siemens and Philips built on the ACR/NEMA standard, before DICOM existed. CT and MR scanners of the 1990s used it for exported files.

## How to recognise it

- The file is a stream of ACR/NEMA elements: group number, element number and length, then the value.
- Element (0009,0010) or another low element of an odd group holds the text `SPI`, `SPI Release 1`, `SPI RELEASE 1` or a name that starts with `SIEMENS`.
- Philips files have the ending `.ANI`, and `ACR-NEMA 1.0` in element (0008,0010).

## Versions and variants

| Scanner | Byte order | What differs |
| --- | --- | --- |
| Siemens Magnetom SP | Most significant byte first | The stream starts at once. Holds a copy of the scanner's own header. Unused bytes at the end |
| Siemens Magnetom Impact | Most significant byte first | 128 bytes before the stream in the files seen, perhaps left by the transfer. Filled up to a multiple of 512 bytes. No overlays |
| Siemens Somatom Plus, Magnetom Vision | Not known | Named as sources of SPI files |
| Philips Gyroscan S5 | Least significant byte first | Four 12-bit pixels packed into three 16-bit words. Filled up to a multiple of 512 bytes |

The standard itself asks for the least significant byte first, but the Siemens files that the FAQ's author saw don't follow it.

## What opens it

| Program | What it does |
|---|---|
| [dicom3tools](http://www.dclunie.com/dicom3tools.html) | Its tables know SPI's private elements; can turn ACR/NEMA files into DICOM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html), the general description, by David Clunie. It says that much of it is guesswork or hearsay
- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html), files of Magnetom SP, Magnetom Impact and Gyroscan S5

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ACR-NEMA 1.0 / 2.0](../a/acr-nema-1-0-2-0.md): the standard that SPI builds on
- [DICOM](../d/dicom.md): took over the same idea of private elements
- [Siemens Somatom Plus CT image](../s/siemens-somatom-plus.md), [Siemens Magnetom Vision MR image](../s/siemens-magnetom-vision.md): these scanners' own files

## Technical specification

The data elements are those of [ACR/NEMA](../a/acr-nema-1-0-2-0.md). SPI's own elements are in groups with odd numbers. In such a group, elements 0010 to 00FF hold names. The name in element 00nn says who made up the elements nn00 to nnFF of the same group. The same maker's elements can so sit at different numbers in two files, and a reader must look for the name first.

Some private elements (the numbers count from the start of the maker's block):

| Element | Maker | Meaning |
| --- | --- | --- |
| (0009,15) | SPI | Unique number of the picture |
| (0009,10) | SIEMENS MED | Recognition code, for example `MR 2.0` (Magnetom SP) or `CT 1.4` (Somatom Plus) |
| (0019,60) | SIEMENS MR VA0  GEN | Flip angle |
| (0021,20) | SIEMENS CM VA0  CMS | Field of view |
| (0021,60) | SIEMENS CM VA0  CMS | Position of the picture |
| (0021,61) | SIEMENS CM VA0  CMS | Direction at right angles to the picture |

In Magnetom SP files the pixels take 12 bits of a 16-bit word, with bit 11 the highest. The four bits above hold drawn overlays, described by groups 6000 to 6006. Elements (0009,1130) and (0009,1131) give the offset and length of the scanner's own header in the file, (0009,1140) and (0009,1141) those of the pixels: 0x2000 and 0x20000 in the example. Groups 7001 and 7005 only fill space.

## Open questions and notes

- The FAQ's author hadn't seen the standard's own text when he wrote.
- The other pages on Siemens scanners describe each scanner's native files, which are quite different.

## Sources

- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html)
- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html)
