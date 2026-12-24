---
id: drishti-pvl
name: "Drishti PVL volume"
also_known_as: ["pvl.nc", "processed volume"]
kinds: ["scientific or geospatial"]
extensions: ["pvl", "pvl.nc", "raw"]
mime_types: []
platforms: []
developers: ["Ajay Limaye", "National Computational Infrastructure"]
first_released: "<=2009"
date_basis: "first date on the page that describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Drishti PVL volume

Volume format of the program Drishti, which shows scans as solid bodies. A new-style volume is an XML text file with one or more files of voxels next to it.

## How to recognise it

- New: a text file ending in `.pvl.nc` with `<!DOCTYPE Drishti_Header>`, and files ending in `.pvl.nc.001`, `.pvl.nc.002` and so on.
- Old: four zero bytes, then a comment of 128 bytes.

## Versions and variants

- **Old PVL**: one file, two bytes for each voxel.
- **New PVL** (`.pvl.nc`): text header and separate voxel files.
- **RAW**: the 13-byte header of the voxel files with raw voxels of any type; read by Drishti Import. Two other forms have 12 bytes without the type, or a header of the user's own length.

## What opens it

| Program | What it does |
|---|---|
| [Drishti](https://github.com/nci/drishti) | Free program of the makers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PVL format](https://paulbourke.net/dataformats/pvl/), Paul Bourke's description of the old and new form, from Drishti's help
- [README](https://github.com/nci/drishti/blob/305cc8885e9eae34e87bb5df9fffc7fc423e03bd/README.md), who made Drishti
- [volumefilemanager.cpp](https://github.com/nci/drishti/blob/305cc8885e9eae34e87bb5df9fffc7fc423e03bd/drishti/volumefilemanager.cpp), Drishti's code for the voxel files
- [raw2pvl.cpp](https://github.com/nci/drishti/blob/305cc8885e9eae34e87bb5df9fffc7fc423e03bd/tools/import/raw2pvl.cpp), the code that writes the text header

## Samples

None recorded yet.

## Original software

- Drishti and Drishti Import

## Related formats

- [OpenVDB volume image](../o/openvdb-volume-image.md): newer versions of Drishti read this too

## Technical specification

All numbers are little-endian. x changes fastest, z slowest.

**Voxel file**, also the common RAW form:

| Offset | Type | Content |
| --- | --- | --- |
| 0 | uint8 | Voxel type: 0 unsigned byte, 1 signed byte, 2 unsigned 16 bits, 3 signed 16 bits, 4 a 32-bit integer, 8 float |
| 1 | int32 | Number of slices in this file |
| 5 | int32 | Width |
| 9 | int32 | Height |
| 13 | | Voxels |

**Text header**: XML with the root `PvlDotNcFileHeader`. Its elements include `rawfile`, `voxeltype` (of the source), `pvlvoxeltype`, `gridsize` (z, y, x), `voxelunit`, `voxelsize`, `description` and `slabsize`, the number of slices in each voxel file. `rawmap` and `pvlmap` list pairs of values that say how the source values were turned into bytes. When all slices are in one file, `slabsize` is the depth plus 1.

**Old PVL**

| Offset | Type | Content |
| --- | --- | --- |
| 0 | int32 | 0 |
| 4 | 128 bytes | Comment |
| 132 | int32 x 3 | Depth, height, width |
| 144 | 2 bytes for each voxel | Value, and strength of the edge there (Sobel filter) |

## Open questions and notes

- Voxel types 1 and 3 are in Drishti's code only, not in its help.

## Sources

- [PVL format](https://paulbourke.net/dataformats/pvl/)
- [README](https://github.com/nci/drishti/blob/305cc8885e9eae34e87bb5df9fffc7fc423e03bd/README.md)
- [volumefilemanager.cpp](https://github.com/nci/drishti/blob/305cc8885e9eae34e87bb5df9fffc7fc423e03bd/drishti/volumefilemanager.cpp)
- [raw2pvl.cpp](https://github.com/nci/drishti/blob/305cc8885e9eae34e87bb5df9fffc7fc423e03bd/tools/import/raw2pvl.cpp)
