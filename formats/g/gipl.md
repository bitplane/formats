---
id: gipl
name: "GIPL (Guy's Image Processing Lab)"
also_known_as: ["Guy's Image Processing Lab format"]
kinds: ["scientific or geospatial"]
extensions: ["gipl", "gipl.gz"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# GIPL (Guy's Image Processing Lab)

GIPL holds a medical picture of up to four dimensions, such as a brain scan made of slices. A header of 256 bytes comes before the plain pixels.

## How to recognise it

- The four bytes at offset 252 are EF FF E9 B0 or 2A E3 89 B8.
- There is nothing to see at the start of the file: it begins with the picture's size.

## Versions and variants

| Variant | What differs |
| --- | --- |
| `.gipl` | As described |
| `.gipl.gz` | The whole file packed with gzip |

## What opens it

| Program | What it does |
|---|---|
| [ITK](https://itk.org/) | A library; reads and writes both variants |
| [STIR](https://stir.sourceforge.net/) | Reads files with 16-bit and floating point pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [itkGiplImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GIPL/src/itkGiplImageIO.cxx), ITK's reader and writer
- [GIPL_ImageFormat.cxx](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/IO/GIPL_ImageFormat.cxx) and [GIPL_ImageFormat.h](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/include/stir/IO/GIPL_ImageFormat.h), STIR's reader and writer

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web were searched on 28 December 2026; the results are libraries that read the format, not the software of Guy's Hospital in London.

## Related formats

- [Analyze AVW](../a/analyze-avw.md), [NIfTI](../n/nifti.md), [MINC MRI](../m/minc-mri.md): other formats for brain scans

## Technical specification

Numbers have their most significant byte first.

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 4 x 2 | Number of pixels in each dimension |
| 8 | 2 | Pixel type |
| 10 | 4 x 4 | Size of a pixel in each dimension, floating point |
| 26 | 80 | Text |
| 106 | 12 x 4 | Matrix, floating point |
| 154 | 4 | Number of its own |
| 158 | 28 | Unused |
| 186 | 1 | Direction flag |
| 187 | 1 | Version flag |
| 188, 196 | 8, 8 | Smallest and largest value, floating point |
| 204 | 4 x 8 | Origin, floating point |
| 236 | 4 | Offset of the pixel values, floating point |
| 240 | 4 | Scale of the pixel values, floating point |
| 244, 248 | 4, 4 | Free for users |
| 252 | 4 | Signature |
| 256 | | Pixels |

| Pixel type | Meaning |
| --- | --- |
| 1 | Two-colour, which ITK reads as one byte for each pixel |
| 7, 8 | Signed and unsigned 8-bit |
| 15, 16 | Signed and unsigned 16-bit |
| 31, 32 | Unsigned and signed 32-bit |
| 64, 65 | 32-bit and 64-bit floating point |

ITK's source also lists numbers for complex values, surfaces and polygons (144, 160, 192, 193, 200, 201), which it doesn't read.

## Open questions and notes

- STIR only handles types 15 and 64.

## Sources

- Date: no source
- [itkGiplImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GIPL/src/itkGiplImageIO.cxx)
- [GIPL_ImageFormat.cxx](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/IO/GIPL_ImageFormat.cxx)
- [GIPL_ImageFormat.h](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/include/stir/IO/GIPL_ImageFormat.h)
