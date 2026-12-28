---
id: cifti-2
name: "CIFTI-2 connectivity file"
also_known_as: ["CIFTI", "Connectivity Informatics Technology Initiative format"]
kinds: ["scientific or geospatial"]
extensions: ["dconn.nii", "dtseries.nii", "dscalar.nii", "dlabel.nii", "pconn.nii", "ptseries.nii"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: []
first_released: ""
date_basis: "the reader gives no date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# CIFTI-2 connectivity file

CIFTI-2 stores brain data as a table: values for places on the brain's surface and in its depth, against time points, maps or other places. It is a [NIfTI-2](../n/nifti.md) file with an XML text that says what rows and columns stand for. The table isn't a picture of the brain.

## How to recognise it

- A NIfTI-2 header with an intent code from 3000 to 3099.
- A header extension with code 32 that holds XML starting with a `CIFTI` element.

## Versions and variants

| Intent code | Content |
| --- | --- |
| 3000 | Unknown |
| 3001 | Dense: every place against every place |
| 3002 | Dense series: places against time |
| 3003 | Parcellated: areas against areas |
| 3004 | Parcellated series |
| 3006 | Dense scalars: maps of values |
| 3007 | Dense labels |
| 3008 | Parcellated scalars |
| 3009 | Parcellated against dense |
| 3010 | Dense against parcellated |
| 3011 | Areas against areas, as a series |
| 3012 | Areas against areas, for several maps |

## What opens it

| Program | What it does |
|---|---|
| [NiBabel](https://github.com/nipy/nibabel) | Python library that reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [parse_cifti2.py](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/cifti2/parse_cifti2.py), NiBabel's reader: header rules, extension code and XML elements
- [cifti2.py](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/cifti2/cifti2.py), names and meaning of the XML elements
- [cifti2_axes.py](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/cifti2/cifti2_axes.py), how the axes are built
- The specification's address is http://www.nitrc.org/projects/cifti. It was not opened for this page

## Samples

- Test files used by NiBabel: [Conte69.MyelinAndCorrThickness.32k_fs_LR.dscalar.nii](https://github.com/demianw/nibabel-nitest-cifti2/blob/26b7cb95d76066b93fd2ee65121b9bdb7e034713/Conte69.MyelinAndCorrThickness.32k_fs_LR.dscalar.nii) (840,936 bytes), [Conte69.MyelinAndCorrThickness.32k_fs_LR.dtseries.nii](https://github.com/demianw/nibabel-nitest-cifti2/blob/26b7cb95d76066b93fd2ee65121b9bdb7e034713/Conte69.MyelinAndCorrThickness.32k_fs_LR.dtseries.nii) (837,864 bytes), [Conte69.MyelinAndCorrThickness.32k_fs_LR.ptseries.nii](https://github.com/demianw/nibabel-nitest-cifti2/blob/26b7cb95d76066b93fd2ee65121b9bdb7e034713/Conte69.MyelinAndCorrThickness.32k_fs_LR.ptseries.nii) (139,264 bytes), [Conte69.parcellations_VGD11b.32k_fs_LR.dlabel.nii](https://github.com/demianw/nibabel-nitest-cifti2/blob/26b7cb95d76066b93fd2ee65121b9bdb7e034713/Conte69.parcellations_VGD11b.32k_fs_LR.dlabel.nii) (1,178,640 bytes)

## Original software

- [Connectome Workbench 2.2.1](https://www.humanconnectome.org/software/get-connectome-workbench): 14 July 2026, for Windows, Linux and Mac; its program wb_command has many [commands for CIFTI files](https://www.humanconnectome.org/software/workbench-command)

That it was the first program for the format is likely, but not proven.

## Related formats

- [NIfTI](../n/nifti.md): the file format underneath

## Technical specification

Header, extension and data follow NIfTI-2. The rules on top of it:

- `dim[1]` to `dim[4]` are 1. `dim[5]` is the number of values in a row, `dim[6]` the number of rows; `dim[7]` is used when there is a third axis.
- `pixdim[0]` may be 0.

The XML has a `Matrix` with one `MatrixIndicesMap` for each kind of axis. The attribute `IndicesMapToDataType` gives the kind:

| Kind | What an index stands for |
| --- | --- |
| `CIFTI_INDEX_TYPE_BRAIN_MODELS` | A point on a surface or a voxel |
| `CIFTI_INDEX_TYPE_PARCELS` | A named area |
| `CIFTI_INDEX_TYPE_SERIES` | A step in time or another regular series; units are second, hertz, metre or radian |
| `CIFTI_INDEX_TYPE_SCALARS` | A named map |
| `CIFTI_INDEX_TYPE_LABELS` | A named map with a table of colours and names |

A `BrainModel` covers one part of the brain. `IndexOffset` is its first index, counted from 0, and `IndexCount` its length. `ModelType` says whether it is a surface or voxels. A surface lists its point numbers in `VertexIndices`; voxels are listed as i, j, k in `VoxelIndicesIJK`.

## Open questions and notes

- The page is based on NiBabel's code alone.

## Sources

- [parse_cifti2.py](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/cifti2/parse_cifti2.py)
- [cifti2.py](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/cifti2/cifti2.py)
- [cifti2_axes.py](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/cifti2/cifti2_axes.py)
- Platforms: [Connectome Workbench](https://www.humanconnectome.org/software/connectome-workbench)
