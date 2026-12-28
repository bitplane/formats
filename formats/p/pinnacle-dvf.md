---
id: pinnacle-dvf
name: "Pinnacle deformation vector field"
also_known_as: ["Pinnacle DVF"]
kinds: ["scientific or geospatial"]
extensions: ["dvf"]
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
needs: ["date", "samples", "documentation", "original software", "second reader"]
---

# Pinnacle deformation vector field

A file from the Pinnacle radiotherapy planning system that says how far each point of one scan has to move to lie on another scan. It holds three volumes, one for each direction, not a picture to look at.

## How to recognise it

- No signature. The first three 32-bit numbers are flags, 0 or 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SlicerRT](https://github.com/SlicerRt/SlicerRT) | Extension for 3D Slicer. Loads the field as a transform |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vtkSlicerPinnacleDvfReader.cxx](https://github.com/SlicerRt/SlicerRT/blob/8f58cc62f8672f0fadcd1fc18b387ae3a24c01d2/PinnacleDvfReader/Logic/vtkSlicerPinnacleDvfReader.cxx), SlicerRT's reader; the layout below comes from it alone

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 and gave only medical papers that name the planning system Pinnacle3 (first of ADAC, later of Philips), not the program.

## Related formats

- [DICOM](../d/dicom.md): has its own object for such fields, Deformable Spatial Registration
- [NRRD](../n/nrrd.md): often used for the same kind of data in research

## Technical specification

| Content | Type |
| --- | --- |
| 1 if the file is little-endian. SlicerRT reads the flag but doesn't act on it | int32 |
| 1 if the fixed scan was the secondary one | int32 |
| 1 if the moving scan was the secondary one | int32 |
| Only if one of the last two flags is 1: shift in x, y, z and turn about x, y, z | 6 x float32 |
| First corner of the box, x, y, z, in voxels | 3 x int32 |
| Last corner of the box | 3 x int32 |
| Size of the field in x, y, z | 3 x int32 |
| Voxel spacing in x, y, z, in mm | 3 x float64 |
| Six planes of bytes, each as large as the field | bytes |

The six planes are, in this order: high bytes of x, y and z (signed), then low bytes of x, y and z (unsigned). A shift is `high + 0.004 * low`. Within a plane x changes fastest, then y, then z. SlicerRT turns the sign of x and y for its own axes.

## Open questions and notes

- The position of the field in the room isn't in the file; it has to come from the scan.
- When the shift belongs to the moving scan, SlicerRT multiplies it by 10, as if it were in cm.

## Sources

- [vtkSlicerPinnacleDvfReader.cxx](https://github.com/SlicerRt/SlicerRT/blob/8f58cc62f8672f0fadcd1fc18b387ae3a24c01d2/PinnacleDvfReader/Logic/vtkSlicerPinnacleDvfReader.cxx)
