---
id: siemens-somatom-plus
name: "Siemens Somatom Plus CT image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Siemens"]
first_released: "<=1996"
date_basis: "the FAQ's text; the scanner's own dates are not known"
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

# Siemens Somatom Plus CT image

This is the native picture file of the Siemens Somatom Plus, a CT scanner. A fixed header of 4096 bytes comes before the pixels.

## How to recognise it

- No signature is known. Byte 516 starts the version, byte 664 the name of the model, as text.
- From byte 3072 on, the header is readable text: product name, hospital, patient.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dicom3tools](http://www.dclunie.com/dicom3tools.html) | Turns the files into DICOM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [somp.tpl](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/somp/somp.tpl), dicom3tools' table of the header
- [sompsrc.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/somp/sompsrc.h), dicom3tools' reader of the pixels
- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html), a short note by the same author, David Clunie

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Siemens Somatom DR CT image](../s/siemens-somatom-dr.md): the older family, with a similar text part
- [SPI (Standard Product Interconnect)](../s/spi-standard-product-interconnect.md): the export format of the same scanner

## Technical specification

Numbers have their least significant byte first; floating point numbers are in the VAX's own form. Offsets are in bytes.

| Offset | Content |
| --- | --- |
| 4 | Block size |
| 6 | Number of blocks in the file |
| 54 | Number of header blocks |
| 76 | First block of the pixels, counted from 1 |
| 78 | Number of pixel blocks |
| 516 | Version (4 characters) |
| 520, 532 | Date and time of the study (12 characters each) |
| 664 | Model (14) |
| 696, 708 | Unique numbers (12 and 64 characters) |
| 1048 | Description (20) |
| 1072, 1080 | Kilovolts, milliampere seconds |
| 1084 | Scan time in seconds (VAX floating point) |
| 1088 | Slice thickness in mm |
| 1196 | Milliamperes |
| 1544 | Table position in mm |
| 1560 | Scan number |
| 1564, 1576 | Date and time of the scan |
| 3072 | Text part, see below |
| 4096 | Pixels, 16 bits each |

Text part, offsets from byte 3072: product (4), version (25), hospital (30), time (60), slice number (72), patient name (96, 24 characters), patient number (120), date (133), comment (273, 40 characters). Scan time, dose, voltage, slice thickness, tilt, zoom and centre stand between date and comment.

## Open questions and notes

- From dicom3tools' source, which always looks for the pixels at byte 4096 and doesn't use the block pointer. No second reader was found.
- dicom3tools takes pixel value 1000 as 0 on the CT scale.
- The number of rows and columns is marked as uncertain in the table (offset 1328).

## Sources

- [somp.tpl](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/somp/somp.tpl)
- [sompsrc.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/somp/sompsrc.h)
- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html)
