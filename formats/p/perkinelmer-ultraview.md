---
id: perkinelmer-ultraview
name: "PerkinElmer UltraVIEW"
also_known_as: ["UltraView ERS raw", "UltraView RS"]
kinds: ["scientific or geospatial"]
extensions: ["tim", "cfg", "htm", "csv", "zpo", "ano", "rec"]
mime_types: []
platforms: []
developers: ["PerkinElmer"]
first_released: "<=2007"
date_basis: "sourced limit: ImageJ plug-in for these files, first version of 17 August 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "platform", "original software"]
---

# PerkinElmer UltraVIEW

A recording made with PerkinElmer's UltraVIEW microscopes. A recording is a folder: the pictures are in many small files, and text files beside them say how big they are and what was recorded.

## How to recognise it

The folder has a `.tim`, `.cfg` or `.htm` file. The picture files have a number as their ending, such as `.2`, `.a` or `.1f`. It is written with the digits 0–9 and a–f.

## Versions and variants

- **UltraVIEW RS** and **UltraVIEW ERS** are two models of the microscope. The ERS also writes one extra picture for each channel (colour of light), which is not part of the recording. Files with the ending `.nam` come from the RS, `.roi` from the ERS.
- Some recordings have TIFF files in place of the plain ones.

## What opens it

| Program | What it does |
|---|---|
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/perkinelmer-ultraview.html) | reads recordings that have a `.htm` file; free |
| [ImageJ PerkinElmer Reader](https://imagej.net/ij/plugins/perkinelmer-reader.html) | reads recordings that have a `.cfg` or `.tim` file; free |
| [PE to Hyperstack](https://worms.biology.wisc.edu/research/microscopy/legacy-software/) | plug-in for ImageJ |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PerkinElmer_Reader.java](https://imagej.net/ij/plugins/download/PerkinElmer_Reader.java), the ImageJ plug-in, by Arne Seitz
- [PerkinElmerReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/PerkinElmerReader.java) of Bio-Formats
- [Bio-Formats: PerkinElmer UltraVIEW](https://bio-formats.readthedocs.io/en/stable/formats/perkinelmer-ultraview.html)

## Samples

None recorded yet.

## Original software

UltraVIEW, by PerkinElmer.

## Related formats

- [TIFF](../t/tiff.md)
- [Raw bitmap](../r/raw-bitmap.md)

## Technical specification

### Picture files

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | not explained; both readers skip it |
| 6 | width × height × 2 | pixels, low byte first, greater is brighter |

Bio-Formats works out the number of bytes for each pixel from the size of the file. The ImageJ plug-in always takes two. The first pixel is at the top left.

### Names

The name of a picture file is the name of the recording, then `_` and three digits for the slice (the depth in the sample), then the number as the ending. If the slice is missing, a file may hold all slices one after the other, with the 6 bytes at the start only.

The number counts channels and points in time together. With two channels, the files 1 and 2 are the extra pictures. File 3 is the first channel and file 4 the second channel at the first time, 5 and 6 are the next time, and so on. Bio-Formats starts at the lowest number that it finds.

### Text files

**`.tim`** has values with spaces or line ends between them:

1. number of channels or times
2. one or two zeros (may be missing)
3. number of slices
4. one more whole number (may be missing)
5. `um`, the unit
6. size of a pixel, two values
7. width
8. height
9. the start, the depth in bits and a label for each of the three directions

The two readers don't agree on which of the values at 6 is for x. The ImageJ plug-in takes the first, Bio-Formats the second.

**`.cfg`** has marks like those of XML. The plug-in uses `<Name>`, `<X>`, `<Y>`, `<Z>`, `<C>` (channels), `<T>` (times, one more than there are), `<Binning>`, `<XPixelSize>`, `<YPixelSize>` and `<Space>` (distance of the slices).

**`.htm`** is a table for a web browser with the same facts, start and end time, and for each channel the exposure time and the colours of light. **`.zpo`** has the depths of the slices.

## Open questions and notes

- What `.ano` and `.rec` hold is not known; Bio-Formats only lists them.

## Sources

- [PerkinElmer_Reader.java](https://imagej.net/ij/plugins/download/PerkinElmer_Reader.java)
- [PerkinElmerReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/PerkinElmerReader.java)
- [Bio-Formats: PerkinElmer UltraVIEW](https://bio-formats.readthedocs.io/en/stable/formats/perkinelmer-ultraview.html)
