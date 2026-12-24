---
id: scanco-isq
name: "SCANCO ISQ and RAD"
also_known_as: ["ISQ", "RSQ", "RAD", "CTDATA-HEADER_V1"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["isq", "rsq", "rad"]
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

# SCANCO ISQ and RAD

Scan files of SCANCO Medical's micro-CT scanners. ISQ holds a block of finished slices, RAD a single picture without a third dimension; RSQ has the ISQ header, and what is in it isn't explained in the sources. All three start with the same fields. Processed pictures are kept in [SCANCO AIM](../s/scanco-aim.md).

## How to recognise it

The first 16 bytes are the text `CTDATA-HEADER_V1`. A RAD file has the type number 9 at offset 16, or a third size of 0 at offset 64.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ITK | reads ISQ, RSQ and RAD and writes ISQ, in its module IOScanco |
| VTK-DICOM | reads ISQ, RSQ and RAD |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITK, `itkISQHeaderIO.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkISQHeaderIO.cxx): the header blocks of ISQ and RAD and the calibration block. The repository has files for Claude and other coding tools (`CLAUDE.md`, `AGENTS.md`); none of its last 300 commits is marked as written with one
- [ITK, `itkScancoImageIO.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkScancoImageIO.cxx): the voxels and the conversion to Hounsfield units
- [ITK, `itkScancoDataManipulation.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkScancoDataManipulation.cxx): numbers and dates
- [VTK-DICOM, `vtkScancoCTReader.cxx`](https://github.com/dgobbi/vtk-dicom/blob/7234e5ac44c101c5021bfa9457fd38e2990776c6/Source/vtkScancoCTReader.cxx): the reader of 2015 with the same layout

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SCANCO AIM](../s/scanco-aim.md): the format of processed pictures

## Technical specification

Numbers are 32 bits, low byte first. The header is made of blocks of 512 bytes.

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | 16 | `CTDATA-HEADER_V1` |
| 16 | 4 | type of the data: 3 in the files ITK writes, 9 for RAD |
| 20 | 4 | size of the picture data in bytes |
| 24 | 4 | the same in blocks of 512 bytes |
| 28 | 4 | patient number |
| 32 | 4 | scanner number |
| 36 | 8 | date: units of 100 nanoseconds since 17 November 1858, as on VMS |
| 44 | 12 | size x, y, z in voxels |
| 56 | 12 | size x, y, z in micrometres; in a RAD file in millionths of a millimetre |

ISQ goes on like this:

| Offset | Meaning |
|---|---|
| 68, 72 | thickness of a slice, step between slices, in micrometres |
| 76 | position of the first slice, in micrometres |
| 80, 84 | lowest and highest value |
| 88 | scale of the absorption |
| 92, 96 | number of samples, number of projections |
| 100 | scan distance, in micrometres |
| 104 | type of the scanner |
| 108 | measuring time, in microseconds |
| 112, 116 | number of the measurement, "site" (a number) |
| 120 | reference line, in micrometres |
| 124 | method of reconstruction |
| 128 | name of the patient, 40 bytes |
| 168, 172 | tube voltage in volts, current in microamperes |
| 176 | unused, 332 bytes |
| 508 | start of the voxels: blocks after the first one |

RAD has another order after offset 68: 68 number of the measurement, 72 and 76 lowest and highest value, 80 scale, 84 name of the patient (40 bytes), 124 z position, 132 measuring time, 136 voltage, 140 current, 144 reference line, 148 and 152 first and last position, 508 start of the picture as above.

The voxels start at (value at 508 + 1) × 512. ITK reads them as signed 16-bit numbers, x fastest, then y, then z, not packed.

**Longer headers**: a block after the first can start, 8 bytes in, with the word `MultiHeader`. The block after it is a table of four entries of 128 bytes; an entry named `Calibration` gives the number of calibration blocks. They hold the name of the calibration, the unit, slope and intercept of the density and the absorption of water. Slope, intercept and water are 8-byte fractions in the VAX form.

**Values**: absorption = voxel / scale. In Hounsfield units: 1000 × absorption / absorption of water − 1000.

## Open questions and notes

- The platform is taken from the VAX fractions and the VMS dates in the header.
- Patient names can be in these files. Look at offset 128 before passing one on.

## Sources

- Date: no source
- [ITK, `itkISQHeaderIO.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkISQHeaderIO.cxx)
- [ITK, `itkScancoImageIO.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkScancoImageIO.cxx)
- [ITK, `itkScancoDataManipulation.cxx`](https://github.com/InsightSoftwareConsortium/ITK/blob/baa4c8c692516a993bf08051256bf9fef7d02780/Modules/IO/IOScanco/src/itkScancoDataManipulation.cxx)
- [VTK-DICOM, `vtkScancoCTReader.cxx`](https://github.com/dgobbi/vtk-dicom/blob/7234e5ac44c101c5021bfa9457fd38e2990776c6/Source/vtkScancoCTReader.cxx)
