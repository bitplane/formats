---
id: ge-advantage-windows
name: "GE Advantage Windows image"
also_known_as: ["GE ADW"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["GE Medical Systems"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["first release date", "file name or ending", "second independent reader", "maker's documentation"]
---

# GE Advantage Windows image

One slice of a magnetic resonance scan in the form used by GE's Advantage Windows workstation. The file has a long header with fixed places for the details of the patient, the examination, the series and the picture, and then plain 16-bit pixels.

## How to recognise it

There is no signature. ITK accepts a file when its length is exactly

3228 + length of the variable header + width × height × 2,

with the length of the variable header at offset 3232 and width and height at 2216 and 2218.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ITK](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/src/itkGEAdwImageIO.cxx) (C++ library) | Reads a file, or a series of files as a volume. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [itkGEAdwImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/src/itkGEAdwImageIO.cxx) and its [table of places](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/include/itkGEAdwImageIO.h).
- [itkIPLCommonImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/IPL/src/itkIPLCommonImageIO.cxx) reads the numbers and the pixels.

## Samples

None recorded yet.

## Original software

GE Advantage Windows workstation.

## Related formats

- [GE scanner image (IMGF)](../g/ge-scanner-image.md) and [GE Signa MR image (3.x and 4.x)](../g/ge-signa-mr.md) are the forms of the scanners themselves. Header fields have similar names there but other places.

## Technical specification

All numbers have the high byte first. Texts have a fixed length.

| Offset | Type | Meaning |
|---|---|---|
| 0 | 4 characters | Suite |
| 7 | 13 characters | Product |
| 124 | 16 bits | Examination number |
| 126 | 33 characters | Hospital |
| 200 | 32 bits | Strength of the magnet |
| 204 | 13 characters | Patient number |
| 217 | 25 characters | Patient name |
| 328 | 32 bits | Date and time of the examination, seconds since 1970 |
| 1166 | 16 bits | Series number |
| 1168 | 32 bits | Date of the series |
| 1228 | 16 bits | Direction of the slices in the series |
| 2196 | 16 bits | Picture number |
| 2200 | 32 bits | Date of the picture |
| 2212 | 32-bit float | Slice thickness in millimetres |
| 2216 | 16 bits | Width in pixels |
| 2218 | 16 bits | Height in pixels |
| 2220 | 32-bit float | Field of view |
| 2236, 2240 | 32-bit floats | Size of a pixel in x and y |
| 2300 | 16 bits | Direction of the slice |
| 2304 | 32-bit float | Distance between scans in millimetres |
| 2316 | 32-bit float | Position of the slice |
| 2344 to 2376 | nine 32-bit floats | Corners of the slice in space: upper left, upper right, bottom right, each with its distance to the right, to the front and to the top |
| 2384, 2388, 2392 | 32 bits each | Repetition, inversion and echo time in microseconds |
| 2400, 2402 | 16 bits each | Number of echoes, number of this echo |
| 2408 | 32-bit float | Number of excitations |
| 2444 | 16 bits | Flip angle |
| 3232 | 32 bits | Length of the variable header |

The pixels start at 3228 plus the length of the variable header. They are signed 16-bit numbers in rows, without packing.

## Open questions and notes

- The place names in the header of ITK's reader come from its author; what the other bytes hold is not described.
- A GitHub search for a second reader by name found none. The code search was not used.

## Sources

- Date: no source
- [itkGEAdwImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/src/itkGEAdwImageIO.cxx)
- [table of places](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/include/itkGEAdwImageIO.h)
- [itkIPLCommonImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/IPL/src/itkIPLCommonImageIO.cxx)
