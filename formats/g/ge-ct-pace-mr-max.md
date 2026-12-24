---
id: ge-ct-pace-mr-max
name: "GE CT Pace and MR Max image"
also_known_as: ["GE Yokogawa image", "GE Quantex", "GE Resona"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Yokogawa Medical Systems", "GE"]
first_released: "<=1996"
date_basis: "dates in the FAQ; the scanners' own dates are not known"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "second reader"]
---

# GE CT Pace and MR Max image

This is the picture file of two scanners that Yokogawa Medical Systems built for GE: the CT Pace and the MR Max. Both use one layout: a study header, a picture header and packed 16-bit pixels.

## How to recognise it

- The study header starts with `!STD`, the picture header with `!IMG`. In plain files `!STD` is at byte 0 and `!IMG` at byte 512.
- Files taken from tape can have 256 more bytes in front; then the headers are at 256 and 768.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dicom3tools](http://www.dclunie.com/dicom3tools.html) | Turns the files into DICOM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html), the headers and the packing, by David Clunie
- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html), the note on MR Max
- [pace.tpl](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/pace/pace.tpl), dicom3tools' table of both headers
- [pacesrc.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/pace/pacesrc.h), dicom3tools' unpacker, by the same author

GE's own documents are numbered 46-021856 (CT Pace) and 46-021862 (MR Max). No public copy was found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GE scanner image (IMGF)](../g/ge-scanner-image.md): the files of GE's American scanners, which are different
- [GE CT Sytec image](../g/ge-ct-sytec.md): another scanner of the same time

## Technical specification

Numbers have their most significant byte first; floating point numbers are IEEE.

| Offset in the study header | Content |
| --- | --- |
| 0x00 | `!STD` |
| 0x06 | 1 for CT, 2 for MR |
| 0x07 | Scanner: 1 CT 8600, 2 CT 8800, 3 CT 9000, 4 EMI, 5 ImageMax, 6 Resona (MR Max), 7 Quantex (CT Pace) |
| 0x0A | Study number |
| 0x10, 0x1A | Date (yyyy/mm/dd) and time as text |
| 0x26 | Patient number |
| 0x36 | Patient name |
| 0x50, 0x5C | Age, sex |

The picture header is 1024 bytes long:

| Offset in the picture header | Content |
| --- | --- |
| 0x000 | `!IMG` |
| 0x004 | Number of blocks of 1024 bytes before the pixels, counted from the start of the picture header |
| 0x010, 0x012, 0x014 | Series, scan and picture number |
| 0x020, 0x02A | Date and time as text |
| 0x040, 0x042 | Head or feet first, position of the patient |
| 0x050 | Plane |
| 0x06C, 0x070 | Field of view, slice thickness |
| 0x0C8, 0x0E0, 0x0E6, 0x0F0 | CT: tilt, scan time, milliamperes, kilovolts |
| 0x10A, 0x110, 0x115, 0x130 | MR: repetition time, inversion time, echo time, field |
| 0x1A0, 0x1A2 | Width and height |
| 0x1A4 | Pixel size |
| 0x1AC | Flags; bit 5 probably means that the pixels aren't packed |

Packed pixels are signed 16-bit values and are read byte by byte. The reader starts in full mode.

| Bytes | Meaning |
| --- | --- |
| 0x80 | Switch between full mode and difference mode |
| 0x81, count | Repeat the last pixel count times, also across the end of a row |
| Two bytes in full mode | The next pixel, most significant byte first |
| One byte in difference mode | A signed number that is added to the last pixel |

## Open questions and notes

- FAQ and dicom3tools have the same author, so this is one source. No second reader was found.
- Some dates are also stored as a number of days. The FAQ's author worked out that day 1 is 1 January 1980.

## Sources

- [Medical Image Format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html)
- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html)
- [pace.tpl](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/pace/pace.tpl)
- [pacesrc.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/pace/pacesrc.h)
