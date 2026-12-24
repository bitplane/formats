---
id: nifti
name: "NIfTI"
also_known_as: ["NIfTI-1", "NIfTI-2"]
kinds: ["scientific or geospatial"]
extensions: ["nii", "nii.gz", "hdr", "img"]
mime_types: []
platforms: []
developers: ["NIfTI Data Format Working Group (National Institutes of Health)"]
first_released: "2003"
date_basis: "sourced"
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

# NIfTI

Brain scans, mostly from MRI. A file holds a block of measurements in three dimensions, or a row of such blocks over time, and says how it lies in the head. A working group at the American National Institutes of Health made it from the older [Analyze 7.5](../i/img-hdr.md) format.

## How to recognise it

| Kind | Beginning | Mark |
|---|---|---|
| NIfTI-1, one file | the number 348 (4 bytes) | `6E 2B 31 00` ("n+1") at byte 344 |
| NIfTI-1, two files | the number 348 | `6E 69 31 00` ("ni1") at byte 344 |
| NIfTI-2 | the number 540 | not looked up |

Numbers may be little-endian or big-endian. One file has the extension `.nii`; two files are `.hdr` and `.img`. Files are often packed with gzip (`.nii.gz`).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| NIfTI-1 | 2 September 2003 | The first version | [Wikipedia](https://en.wikipedia.org/wiki/Neuroimaging_Informatics_Technology_Initiative), [nifti1.h](https://raw.githubusercontent.com/NIFTI-Imaging/nifti_clib/8f72d1165aa62320cc6982d6ddd71a7f6b9924c5/niftilib/nifti1.h) |
| NIfTI-1.1 | early 2005 | A layout for extra data behind the header, and small changes | [NIfTI](https://nifti.nimh.nih.gov/nifti-1/) |
| NIfTI-2 | not found | A longer header with larger numbers | [NIfTI](https://nifti.nimh.nih.gov/nifti-2/) |

## What opens it

| Program | What it does |
|---|---|
| [nifti_clib](https://github.com/NIFTI-Imaging/nifti_clib) (C) | the owner's own library; reads and writes |
| [NiBabel](https://nipy.org/nibabel/) (Python) | reads and writes NIfTI-1 and NIfTI-2 |
| Bio-Formats (Java) | reads; refuses some kinds of numbers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NIfTI-1 data format](https://nifti.nimh.nih.gov/nifti-1/): the owner's page, with an introduction, diagrams and a list of fields
- [nifti1.h](https://raw.githubusercontent.com/NIFTI-Imaging/nifti_clib/8f72d1165aa62320cc6982d6ddd71a7f6b9924c5/niftilib/nifti1.h): the specification itself, written as notes in a C file
- [NIfTI-2 data format](https://nifti.nimh.nih.gov/nifti-2/)

## Samples

- [Test data on the owner's site](https://nifti.nimh.nih.gov/nifti-1/data)

## Original software

None recorded yet.

## Related formats

- [Analyze 7.5](../i/img-hdr.md): the older format. NIfTI-1 uses the empty places in its header
- [MINC](../m/minc-mri.md), [DICOM](../d/dicom.md): other formats for scans

## Technical specification

The NIfTI-1 header has 348 bytes. It gives the number of dimensions and the size of each, the kind of number (8 to 128 bits), the distance between points, and how to turn a position in the file into a place in the head. The most important fields:

| Offset | Size | Meaning |
|---|---|---|
| 40 | 8 × 2 | number of dimensions, then the size of each (x, y, z, time, ...) |
| 70 | 2 | kind of number: 2 for 8 bits without sign, 4 and 8 for 16 and 32 bits with sign, 16 and 64 for 32 and 64 bits floating point, 128 for red, green, blue |
| 72 | 2 | bits for each point |
| 76 | 8 × 4 | distances between points, from the second number on |
| 108 | 4 | where the measurements start, a floating-point number |
| 112 | 4 | slope |
| 116 | 4 | offset |

The first dimension changes fastest. If the slope isn't 0, the true value is slope × stored value + offset.

In a single file the measurements begin at byte 352 or later. With two files they begin at the start of the `.img` file.

A program that does not find the mark at byte 344 should read the header as Analyze 7.5.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Neuroimaging_Informatics_Technology_Initiative>
- <https://nipy.org/nibabel/>
- <https://nifti.nimh.nih.gov/nifti-1/>
- <https://nifti.nimh.nih.gov/nifti-2/>
- <https://raw.githubusercontent.com/NIFTI-Imaging/nifti_clib/8f72d1165aa62320cc6982d6ddd71a7f6b9924c5/niftilib/nifti1.h>
- [Bio-Formats: NIfTI](https://bio-formats.readthedocs.io/en/stable/formats/nifti.html)
- [Bio-Formats: `NiftiReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/NiftiReader.java)
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
