---
id: siemens-somatom-dr
name: "Siemens Somatom DR CT image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Siemens"]
first_released: "unknown"
date_basis: "no source"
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

# Siemens Somatom DR CT image

This is the native picture file of the Siemens Somatom DR family of CT scanners. It keeps a copy of the text that the scanner printed on the film.

## How to recognise it

- No signature is known. A picture of 256 by 256 pixels makes a file of 133,120 bytes.
- From byte 512 on, readable text in lines of 40 characters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dicom3tools](http://www.dclunie.com/dicom3tools.html) | Its program somtopgm turns the pixels into a [PGM](../p/pbm-pgm-ppm.md) picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html), the header field by field, by David Clunie, who had no files of his own
- [somtopgm.cc](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/appsrc/simple/somatom/somtopgm.cc), dicom3tools' small converter, by the same author

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Siemens Somatom Plus CT image](../s/siemens-somatom-plus.md): a later family
- [Siemens Magnetom GBS MR image](../s/siemens-magnetom-gbs.md): an MR scanner that also keeps the film text

## Technical specification

Numbers have their least significant byte first.

| Offset | Content |
| --- | --- |
| 0 | Header with binary fields, 512 bytes |
| 512 | Film text, 24 rows of 40 characters, then unused bytes |
| 2048 | Pixels, 16 bits each |

Fields of the first 512 bytes:

| Offset | Content |
| --- | --- |
| 66 | Archive mode: 0 raw data, `B` 256 by 256, `C` 512 by 512 |
| 67 | 0 uncompressed, 2 compressed |
| 72 | Number of rows and columns |
| 130 | `P` for a picture, `R` for raw data |
| 131 | Scan mode: 0 slice, `Q` quick, `S` serial, `C` heart, `T` overview (topogram), `H` time series, `X` test |
| 132 | Field of view in mm |
| 134 | Scan time, times 10 |
| 136, 138 | Kilovolts, dose in milliampere seconds |
| 140, 142 | Slice thickness, tilt |
| 144, 146 | Table position and height |
| 310, 312 | Width and centre of the first display window |
| 314, 316 | Width and centre of the second display window |

Places in the film text, counted from byte 512: product 0, hospital 15, patient number 40, patient name 53, date 80, time 120, slice 205, scan time 723, voltage 763, dose 803, thickness 843, tilt 883, table position 923. The patient's name is nowhere else in the file.

## Open questions and notes

- How compressed files are packed isn't described.
- Overview pictures (topograms) have the same layout.

## Sources

- Date: no source
- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html)
- [somtopgm.cc](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/appsrc/simple/somatom/somtopgm.cc)
