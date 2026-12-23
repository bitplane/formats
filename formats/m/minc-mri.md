---
id: minc-mri
name: "MINC MRI"
also_known_as: ["Medical Imaging NetCDF"]
kinds: ["scientific or geospatial"]
extensions: ["mnc"]
mime_types: []
platforms: []
developers: ["Peter Neelin", "McConnell Brain Imaging Centre, McGill University"]
first_released: "1992"
date_basis: "sourced; first release of the software"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MINC MRI

Brain scans and other medical pictures in three or more dimensions. Peter Neelin made it in 1992 at the McConnell Brain Imaging Centre in Montreal, because every scanner had its own format.

## How to recognise it

The extension is `.mnc` for both versions. Version 1 is a [NetCDF](../n/netcdf.md) file, and version 2 is an [HDF5](../h/hdf5.md) file, so each begins as those files do.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MINC 1 | 1992 | Built on NetCDF. Files can't be larger than 2 GB | [McGill](https://www.bic.mni.mcgill.ca/ServicesSoftware/MINC), [MINC 2.0 reference](https://en.wikibooks.org/wiki/MINC/SoftwareDevelopment/MINC2.0_File_Format_Reference) |
| MINC 2 | 2002 to 2003 (work on it) | Built on HDF5. Very large files, packing, and copies in several sizes | [McGill](https://www.bic.mni.mcgill.ca/ServicesSoftware/MINC), [MINC 2.0 reference](https://en.wikibooks.org/wiki/MINC/SoftwareDevelopment/MINC2.0_File_Format_Reference) |

## What opens it

| Program | What it does |
|---|---|
| [MINC tools](https://www.bic.mni.mcgill.ca/ServicesSoftware/MINC) | the owner's own programs; read and write |
| [Bio-Formats](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/MINCReader.java) (Java) | reads versions 1 and 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The MINC 2.0 file format](https://en.wikibooks.org/wiki/MINC/SoftwareDevelopment/MINC2.0_File_Format_Reference), the full reference
- [MINC](https://en.wikibooks.org/wiki/MINC), a free book about the format and its tools

## Samples

None recorded yet.

## Original software

- [MINC tools](https://www.bic.mni.mcgill.ca/ServicesSoftware/MINC)

## Related formats

- [NetCDF](../n/netcdf.md): the container of version 1
- [HDF5](../h/hdf5.md): the container of version 2

## Technical specification

The picture is one block of numbers called `image`. In version 1 it is at the top level. In version 2 it is at `/minc-2.0/image/0/image`, and smaller copies may follow under other numbers. The size and the step of each direction (`xspace`, `yspace`, `zspace`) are stored beside it.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.bic.mni.mcgill.ca/ServicesSoftware/MINC>
- <https://en.wikibooks.org/wiki/MINC/SoftwareDevelopment/MINC2.0_File_Format_Reference>
- [Bio-Formats: `MINCReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/MINCReader.java)
