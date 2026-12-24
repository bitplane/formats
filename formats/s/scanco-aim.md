---
id: scanco-aim
name: "SCANCO AIM"
also_known_as: ["AIM", "AIMDATA"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["aim"]
mime_types: []
platforms: ["OpenVMS"]
developers: ["SCANCO Medical"]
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
needs: ["date", "samples", "documentation"]
---

# SCANCO AIM

A picture format of SCANCO Medical, a maker of micro-CT scanners. A file holds a block of voxels, either measured values or a mask of two values, with a text log of how it was made. It is made from a scan in the format [SCANCO ISQ](../s/scanco-isq.md), whose size the log still gives.

## How to recognise it

- **Version 3**: the 15 characters `AIMDATA_V030` and three spaces, then a zero byte.
- **Version 2**: often no signature. The file starts with the 32-bit number 20, low byte first (`14 00 00 00`), then the number 140. ITK also accepts the text `AIMDATA_V020`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 020 | sizes and positions are 32-bit numbers | ITK |
| 030 | signature in front; sizes and positions are 64-bit numbers | ITK |

## What opens it

| Program | What it does |
|---|---|
| ITK | reads and writes both versions, in its module IOScanco |
| VTK-DICOM | reads both versions; ITK's code carries its copyright notice and comes from it |
| Bio-Formats | reads only files of 16-bit values |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITK, `itkAIMHeaderIO.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkAIMHeaderIO.cxx): both headers, field by field, and the log. The repository has files for Claude and other coding tools (`CLAUDE.md`, `AGENTS.md`); none of its last 300 commits is marked as written with one
- [ITK, `itkScancoImageIO.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkScancoImageIO.cxx): the voxel types and the three packings
- [ITK, `itkScancoDataManipulation.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkScancoDataManipulation.cxx): numbers and dates
- [VTK-DICOM, `vtkScancoCTReader.cxx`](https://github.com/dgobbi/vtk-dicom/blob/7234e5ac44c101c5021bfa9457fd38e2990776c6/Source/vtkScancoCTReader.cxx): the reader of 2015 that has the same layout
- [Bio-Formats, `AIMReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/AIMReader.java): a separate, shorter reader
- [Bio-Formats, AIM](https://bio-formats.readthedocs.io/en/latest/formats/aim.html): ending and maker

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SCANCO ISQ and RAD](../s/scanco-isq.md): what the scanner writes

## Technical specification

Numbers are low byte first. Fractions are in the VAX form: the two 16-bit halves are exchanged, and the value is a quarter of what the same bits mean on today's computers.

A file is: the signature (version 3 only, 16 bytes), a table of lengths, the picture header, the log, the voxels, further data.

**Table of lengths**: five numbers of 4 bytes (version 2) or 8 bytes (version 3): length of this table (20 or 40), of the picture header (140 or 224), of the log, of the voxels, of the further data.

**Picture header**, with offsets from the start of the file:

| Version 2 | Version 3 | Meaning |
|---|---|---|
| 20 | 56 | version |
| 24, 28 | – | places for the addresses of log and voxels in memory |
| 32 | 60 | number |
| 36 | 64 | reference |
| 40 | 68 | type of the voxels |
| 44 | 72 | position x, y, z |
| 56 | 96 | size x, y, z in voxels |
| 68 | 120 | offset x, y, z |
| 80 | 144 | size of the larger picture it was cut from, x, y, z |
| 92 | 168 | position in that picture, x, y, z |
| 104 | 192 | size of the part, x, y, z |
| 116 | 216 | offset for tests, x, y, z |
| 128 | 240 | step between voxels, x, y, z |
| 140 | 264 | description of the further data, 20 or 16 bytes |
| 160 | 280 | the log |

Version, number, reference and type are always 4 bytes; the groups of three are 3 × 4 bytes in version 2 and 3 × 8 bytes in version 3. The step is a fraction in millimetres in version 2 and a whole number of millionths of a millimetre in version 3.

**Log**: lines of text, each a name padded with spaces and a value; lines that start with `!` are comments. Among them are `Original Creation-Date`, `Orig-ISQ-Dim-p` and `Orig-ISQ-Dim-um` (size of the scan in voxels and in micrometres), `Mu_Scaling`, `HU: mu water`, `Density: slope`, `Density: intercept` and `Density: unit`. The voxels start right after it. The absorption is the value divided by `Mu_Scaling`; value × slope + intercept is the density.

**Voxels**: x runs fastest, then y, then z.

| Type | Voxel |
|---|---|
| `0x00010001` | 8 bits, signed |
| `0x00160001`, `0x000d0001` | 8 bits, unsigned |
| `0x00020002` | 16 bits, signed |
| `0x00170002` | 16 bits, unsigned |
| `0x00030004` | 32 bits, signed |
| `0x001a0004` | 32-bit fraction |
| `0x00120003`, `0x00060003` | three values of 8 bits, unsigned or signed |
| `0x00060001` | mask, packed bits |
| `0x00150001` | mask, packed as run lengths |
| `0x00080002` | 8 bits, packed as run lengths |

ITK's comment says that only the 8-bit and the 16-bit signed types are fully tested.

**Packed bits** (`0x00060001`): one byte is a block of 2 × 2 × 2 voxels. In each direction the number of blocks is half the size, rounded up. The lowest bit is the voxel at the start of the block; add 1 to the bit number for the next voxel in x, 2 for the next row in y, 4 for the next layer in z. One more byte follows the last block: the value of a voxel whose bit is set. If it is 0, the value is 127. Voxels with a clear bit are 0.

**Run lengths of a mask** (`0x00150001`): first the length of the packed data as a 4-byte (version 2) or 8-byte (version 3) number, which counts itself. Then two bytes: the first value and the second value. Then lengths of one byte. The runs take the two values in turn, starting with the first. A length of 255 stands for 254 voxels, and the next run has the same value again.

**Run lengths of 8-bit voxels** (`0x00080002`): the same length number, then pairs of bytes, count and value. Here 255 is simply a count.

## Open questions and notes

- Bio-Formats takes every file as 16-bit signed voxels and doesn't look at the type.
- The platform is taken from the VAX fractions and VMS dates in the files. The names of the header fields are ITK's; what "reference", "offset for tests" and the further data are for isn't explained there.

## Sources

- Date: no source
- [ITK, `itkAIMHeaderIO.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkAIMHeaderIO.cxx)
- [ITK, `itkScancoImageIO.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkScancoImageIO.cxx)
- [ITK, `itkScancoDataManipulation.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkScancoDataManipulation.cxx)
- [VTK-DICOM, `vtkScancoCTReader.cxx`](https://github.com/dgobbi/vtk-dicom/blob/7234e5ac44c101c5021bfa9457fd38e2990776c6/Source/vtkScancoCTReader.cxx)
- [Bio-Formats, `AIMReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/AIMReader.java)
- [Bio-Formats, AIM](https://bio-formats.readthedocs.io/en/latest/formats/aim.html)
