---
id: ge-ct-sytec
name: "GE CT Sytec image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["GE"]
first_released: "<=1996"
date_basis: "dates in the FAQ; the scanner's own dates are not known"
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

# GE CT Sytec image

This is the picture file of the GE Sytec, a CT scanner whose console was a computer with J-DOS, the Japanese MS-DOS. A header of 3752 bytes comes before plain 16-bit pixels.

## How to recognise it

- No signature is known. The model name is text at byte 7, the hospital at byte 126.
- For 512 by 512 pixels the file has 3752 + 524,288 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dicom3tools](http://www.dclunie.com/dicom3tools.html) | Its program syttopgm turns the pixels into a [PGM](../p/pbm-pgm-ppm.md) picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html), the header field by field, by David Clunie
- [syttopgm.cc](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/appsrc/simple/sytec/syttopgm.cc), dicom3tools' small converter, by the same author

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GE CT Pace and MR Max image](../g/ge-ct-pace-mr-max.md): other GE scanners of the time
- [GE scanner image (IMGF)](../g/ge-scanner-image.md): the files of GE's later scanners

## Technical specification

Numbers have their most significant byte first. Times are counted in seconds from the start of 1970, as in Unix.

| Offset | Content |
| --- | --- |
| 7 | Model |
| 126 | Hospital |
| 204, 217 | Patient number, patient name |
| 328 | Time of the exam |
| 402 | Description |
| 1164, 1166 | Exam number, series number |
| 1224 | Kind of scan: 1 slice, 3 overview |
| 2192 to 2196 | Exam, series and picture number |
| 2204, 2208 | Time and length of the scan |
| 2212 | Slice thickness |
| 2216, 2218 | Width, height |
| 2220 | Field of view |
| 2236, 2240 | Pixel size |
| 2316 | Table position |
| 2320, 2332, 2344 | Centre, direction and corners of the slice |
| 2408, 2412, 2416 | Kilovolts, milliamperes, tilt |
| 3256 | Bits per pixel |
| 3264, 3268 | Width and centre of the display window |
| 3752 | Pixels, signed 16-bit numbers |

The part around the round scan field has the value -1500. No packed files were seen.

## Open questions and notes

- The FAQ says that the MR Vectra, another GE scanner, may share this format, but that this isn't certain.
- The FAQ's author worked the header out from a few sample files, without a document. He guessed the order of the corners.
- No second reader was found.

## Sources

- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html)
- [syttopgm.cc](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/appsrc/simple/sytec/syttopgm.cc)
