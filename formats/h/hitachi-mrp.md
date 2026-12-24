---
id: hitachi-mrp
name: "Hitachi MRP MR image"
also_known_as: ["MRP-7000", "MRP-20"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Hitachi"]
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

# Hitachi MRP MR image

This is the picture file of Hitachi's MRP-7000 and MRP-20, two MR scanners. A header of 1024 bytes comes before plain 16-bit pixels.

## How to recognise it

- `CONT` at byte 0 and `OPEN` at byte 58.
- `MR70` or `MR20` at byte 122.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dicom3tools](http://www.dclunie.com/dicom3tools.html) | Turns the files into DICOM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [himr.tpl](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/himr/himr.tpl), dicom3tools' table of the header
- [himrptrs.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/himr/himrptrs.h) and [himrsrc.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/himr/himrsrc.h), its reader of the pixels

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Shimadzu MR image](../s/shimadzu-mri.md): another Japanese maker's MR files

## Technical specification

Numbers have their most significant byte first.

| Offset | Content |
| --- | --- |
| 0 | `CONT` |
| 28, 32 | Date, time |
| 58 | `OPEN` |
| 66, 68 | Width, height |
| 70, 71 | Kind of data, kind of compression |
| 100, 104 | System number, version |
| 108 | `I` for a picture, `R` for raw data |
| 122 | Scanner: `MR70` for MRP-7000, `MR20` for MRP-20 |
| 128 | Hospital |
| 148, 174 | Patient name, patient number |
| 184 | Slice number |
| 189 | Sex |
| 214 | Slice thickness |
| 218, 224, 228 | Repetition, echo and inversion time |
| 232 | Place of the slice in tenths of a millimetre |
| 268, 272 | Plane, head or feet first |
| 416, 418 | Pixel size in thousandths of a millimetre |
| 954 | Flip angle |
| 1020, 1022 | Centre and width of the display window |
| 1024 | Pixels, unsigned 16-bit numbers |

## Open questions and notes

- From dicom3tools' source alone. It doesn't unpack compressed files, and no second reader was found.

## Sources

- Date: no source
- [himr.tpl](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/himr/himr.tpl)
- [himrptrs.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/himr/himrptrs.h)
- [himrsrc.h](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/libsrc/src/dconvert/himr/himrsrc.h)
