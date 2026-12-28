---
id: siemens-magnetom-vision
name: "Siemens Magnetom Vision MR image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ima"]
mime_types: []
platforms: []
developers: ["Siemens"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Siemens Magnetom Vision MR image

This is the native picture file of the Siemens Magnetom Vision, an MR scanner. It has a header of 6144 bytes at fixed places, then the pixels. Brain studies often store many slices side by side in one picture, called a mosaic.

## How to recognise it

- No signature. The file starts with 32-bit numbers for year, month and day, most significant byte first.
- The name of the maker is at byte 96, the model at byte 281.
- The file's size is 6144 bytes plus two bytes for each pixel.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [AFNI](https://afni.nimh.nih.gov/) | Reads the pictures and cuts up mosaics |
| [ITK](https://itk.org/) | A library; reads single pictures |
| [dicom3tools](http://www.dclunie.com/dicom3tools.html) | Its program vsntopgm turns the pixels into a [PGM](../p/pbm-pgm-ppm.md) picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [siemens_vision.h](https://github.com/afni/afni/blob/6701d6d02f17b60518e932be0657b0e09f050062/src/siemens_vision.h) and [siemens_vision.c](https://github.com/afni/afni/blob/6701d6d02f17b60518e932be0657b0e09f050062/src/siemens_vision.c), AFNI's header and reader
- [itkSiemensVisionImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/Siemens/src/itkSiemensVisionImageIO.cxx), ITK's reader
- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html), the header field by field, by David Clunie
- [vsntopgm.cc](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/appsrc/simple/vision/vsntopgm.cc), dicom3tools' small converter

## Samples

None recorded yet.

## Original software

Not found: the software belongs to the scanner. Archive.org has only manuals of later scanners, and Siemens' present site has nothing about the Vision's software.

## Related formats

- [Siemens Magnetom GBS MR image](../s/siemens-magnetom-gbs.md): an older scanner with a different file
- [SPI (Standard Product Interconnect)](../s/spi-standard-product-interconnect.md): the export format of the same scanner
- [Analyze AVW](../a/analyze-avw.md), [AFNI BRIK / HEAD](../a/afni-brik-head.md): what brain research programs turn the pictures into

## Technical specification

Numbers have their most significant byte first. AFNI also takes files the other way round: if the month at byte 4 isn't between 0 and 12, it swaps the bytes.

| Offset | Type | Content |
| --- | --- | --- |
| 0, 4, 8 | 32-bit integers | Year, month, day; more dates and times follow |
| 96 | Text | Maker |
| 105 | Text | Hospital |
| 281 | Text | Model |
| 768 | Text | Patient name |
| 795 | Text | Patient number |
| 1544 | 64-bit floating point | Slice thickness in mm |
| 1560 | 64-bit floating point | Repetition time |
| 1568 | 64-bit floating point | Echo time |
| 1592 | 64-bit floating point | Frequency |
| 2112 | 64-bit floating point | Flip angle |
| 2560 | 64-bit floating point | Field strength |
| 2864 | 32-bit integer | Number of rows and columns shown |
| 2944, 3009 | Text | Names of the sequence |
| 3744, 3752 | 64-bit floating point | Field of view |
| 3768 | Three 64-bit floating point | Centre of the picture |
| 3792 | Three 64-bit floating point | Direction at right angles to the picture |
| 5000, 5008 | 64-bit floating point | Pixel size in mm |
| 5504 | Text | Copy of the film text; the slice position is at 5806, the view (`Sag`, `Cor` or `Tra`) at 5814 |
| 6144 | 16-bit integers | Pixels |

In a mosaic, the number at 2864 is the size of one slice, and the file is larger than one slice needs. AFNI tells the shape from the file's size: 64 times the size of a slice means 8 by 8 slices, 16 times means 4 by 4.

## Open questions and notes

- ITK refuses files whose size doesn't fit a single picture, so it doesn't read mosaics.
- The three descriptions agree on the offsets that they share.

## Sources

- Date: no source
- [siemens_vision.h](https://github.com/afni/afni/blob/6701d6d02f17b60518e932be0657b0e09f050062/src/siemens_vision.h)
- [siemens_vision.c](https://github.com/afni/afni/blob/6701d6d02f17b60518e932be0657b0e09f050062/src/siemens_vision.c)
- [itkSiemensVisionImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/Siemens/src/itkSiemensVisionImageIO.cxx)
- [Medical Image Format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html)
- [vsntopgm.cc](https://github.com/malaterre/dicom3tools/blob/57db042487dde60c6efa0ead001bc0f41505764b/appsrc/simple/vision/vsntopgm.cc)
