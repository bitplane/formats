---
id: gifti
name: "GIFTI surface"
also_known_as: ["Geometry format under the Neuroimaging Informatics Technology Initiative", "GIfTI"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["gii"]
mime_types: []
platforms: []
developers: ["NIfTI group"]
first_released: "<=2007"
date_basis: "sourced limit: the tool of the reference library was begun in December 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# GIFTI surface

GIFTI is an exchange format for surfaces of the brain and for values on them. It is the companion of the NIfTI format for volumes and takes over its codes. A file is an XML document with one or more tables of numbers. One table can hold the points, another the triangles, and others measurements, names of areas or series over time.

## How to recognise it

An XML file with the root element `GIFTI`. It has the attributes `Version` and `NumberOfDataArrays`.

## Versions and variants

The ending is always `.gii`; what is inside is often shown by a middle part of the name, such as `.surf.gii`. The numbers can be stored in four ways, see below.

## What opens it

| Program | What it does |
|---|---|
| gifti_clib | the reference library in C, with the program `gifti_tool` |
| nibabel | Python library, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Structures of gifti_clib](https://github.com/NIFTI-Imaging/gifti_clib/blob/d3e873d8539d9b469daf7db04093da1d7e73d4f7/gifti_io.h)
- [Reading and writing in gifti_clib](https://github.com/NIFTI-Imaging/gifti_clib/blob/d3e873d8539d9b469daf7db04093da1d7e73d4f7/gifti_xml.c)
- [gifti_tool](https://github.com/NIFTI-Imaging/gifti_clib/blob/d3e873d8539d9b469daf7db04093da1d7e73d4f7/gifti_tool.c), with its history
- [Reader of nibabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/gifti/parse_gifti_fast.py)
- [Codes in nibabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/gifti/util.py)

The format has its home at NITRC, https://www.nitrc.org/projects/gifti/. That site checks visitors for bots and was not read.

## Samples

- Test files of nibabel: [`ascii.gii`](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/gifti/tests/data/ascii.gii) (2,878 bytes), [`base64bin.gii`](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/gifti/tests/data/base64bin.gii) (2,049 bytes), [`external.gii`](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/gifti/tests/data/external.gii) (1,498 bytes), [`gzipbase64.gii`](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/gifti/tests/data/gzipbase64.gii) (712,631 bytes), [`label.gii`](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/gifti/tests/data/label.gii) (862,335 bytes), [`rh.aparc.annot.gii`](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/gifti/tests/data/rh.aparc.annot.gii) (47,942 bytes), [`rh.shape.curv.gii`](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/gifti/tests/data/rh.shape.curv.gii) (641,433 bytes), [`task.func.gii`](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/gifti/tests/data/task.func.gii) (36,622 bytes)

## Original software

- [gifti_clib](https://github.com/NIFTI-Imaging/gifti_clib/tree/d3e873d8539d9b469daf7db04093da1d7e73d4f7): the C library of the NIfTI group with the program `gifti_tool`, which shows, checks and writes such files; open source

## Related formats

- [FreeSurfer surface, curvature and paint files](../f/freesurfer-surface.md) and [BrainVoyager surface (SRF)](../b/brainvoyager-srf.md): older formats for the same purpose

## Technical specification

The order of the elements:

- `GIFTI`
  - `MetaData`: any number of `MD` elements, each with a `Name` and a `Value`
  - `LabelTable`: `Label` elements with the attributes `Key`, `Red`, `Green`, `Blue` and `Alpha` (0 to 1); the text is the name of the area. Files from before 2010 can have `Index` instead of `Key`
  - `DataArray`, one for each table
    - `MetaData`
    - `CoordinateSystemTransformMatrix` with `DataSpace`, `TransformedSpace` and `MatrixData` (16 numbers)
    - `Data`

The attributes of `DataArray`:

| Attribute | Meaning |
|---|---|
| `Intent` | what the numbers are, as a NIfTI name: `NIFTI_INTENT_POINTSET` for points, `NIFTI_INTENT_TRIANGLE` for triangles, others for values |
| `DataType` | type of the numbers, as a NIfTI name |
| `ArrayIndexingOrder` | `RowMajorOrder` (last index fastest) or `ColumnMajorOrder` (first index fastest) |
| `Dimensionality` | number of dimensions, up to 6 |
| `Dim0`, `Dim1` … | size of each dimension |
| `Encoding` | how the numbers are written, see below |
| `Endian` | `LittleEndian` or `BigEndian` |
| `ExternalFileName`, `ExternalFileOffset` | for numbers in another file |

| Encoding | Contents of `Data` |
|---|---|
| `ASCII` | numbers as text |
| `Base64Binary` | the bytes of the numbers in Base64 |
| `GZipBase64Binary` | the bytes packed and then written in Base64; in spite of the name it is a zlib stream, not a gzip file |
| `ExternalFileBinary` | empty; the bytes are in the other file from the given position |

A plain surface has two tables: points with the sizes n and 3, and triangles with the sizes m and 3. Triangles hold point numbers that count from 0.

## Open questions and notes

- The full name and the group behind the format were taken from the readers; the standard itself was not opened.

## Sources

- [Structures of gifti_clib](https://github.com/NIFTI-Imaging/gifti_clib/blob/d3e873d8539d9b469daf7db04093da1d7e73d4f7/gifti_io.h)
- [Reading and writing in gifti_clib](https://github.com/NIFTI-Imaging/gifti_clib/blob/d3e873d8539d9b469daf7db04093da1d7e73d4f7/gifti_xml.c)
- [gifti_tool](https://github.com/NIFTI-Imaging/gifti_clib/blob/d3e873d8539d9b469daf7db04093da1d7e73d4f7/gifti_tool.c)
- [Reader of nibabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/gifti/parse_gifti_fast.py)
- [Codes in nibabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/gifti/util.py)
