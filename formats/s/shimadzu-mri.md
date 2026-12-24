---
id: shimadzu-mri
name: "Shimadzu MR image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Shimadzu"]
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

# Shimadzu MR image

This is the picture file of Shimadzu's MR scanners. One file holds all pictures of a series, behind a common header and a table with one entry for each picture.

## How to recognise it

- No signature is known. The header is text with fixed places: name at byte 8, hospital at 62, date as `YY-MM-DD` at 80.

## Versions and variants

| Variant | What differs |
| --- | --- |
| Standard | Header of 512 bytes, table entries of 48 bytes |
| Extended | The number at byte 446 is above 255. Header of 2048 bytes, table entries of 256 bytes |

## What opens it

| Program | What it does |
|---|---|
| [dicom3tools](http://www.dclunie.com/dicom3tools.html) | Turns the files into DICOM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html), header and table field by field, by David Clunie; it calls this "Revision 3"
- [shim.tpl](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/shim/shim.tpl), dicom3tools' table of the header
- [shimptrs.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/shim/shimptrs.h), dicom3tools' search for the pixels, by the same author

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DICOM](../d/dicom.md): what the files are turned into

## Technical specification

Numbers have their most significant byte first.

| Offset | Content |
| --- | --- |
| 0 | System number |
| 8, 24 | Patient name, patient number |
| 36, 38 | Sex, age |
| 42 | Comment |
| 62 | Hospital |
| 80, 88 | Date, time |
| 96, 104 | Part of the body, sequence |
| 112, 120, 128 | Repetition, echo and inversion time as text |
| 260 | Number of pictures |
| 266, 268 | Width, height |
| 282 | First block of the pixels, counted from 1; blocks have 512 bytes |
| 334 | Direction of the slices: 1 transverse, 2 coronal, 3 sagittal |
| 386, 388, 390 | Repetition, echo and inversion time |
| 406 | Flip angle |
| 434, 440 | Size of the field in tenths of a millimetre |
| 446 | Revision; above 255 means the extended variant |

The table of pictures follows the header. In each entry, the number at byte 6 is the time in seconds since the first slice, and that at byte 8 the place of the slice. Another number says how many blocks after the first pixel block this picture starts. Pixels are 16 bits, not packed.

## Open questions and notes

- The two texts by the same author disagree on where an entry keeps its start block. The program reads bytes 28 and 29 in standard files, and bytes 48 to 51 in extended ones, with the low half first. The FAQ names byte 30, and bytes 50 and 52. The program was made to work on files, but its author's test files aren't known.
- No second reader was found.

## Sources

- Date: no source
- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html)
- [shim.tpl](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/shim/shim.tpl)
- [shimptrs.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/shim/shimptrs.h)
