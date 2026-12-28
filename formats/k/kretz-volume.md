---
id: kretz-volume
name: "Kretz ultrasound volume (KRETZFILE)"
also_known_as: ["KRETZFILE", "GE Voluson volume", "VOL", "Kretzfile"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["vol", "v00"]
mime_types: []
platforms: ["ultrasound scanners"]
developers: ["Kretz", "GE Healthcare"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "specification"]
---

# Kretz ultrasound volume (KRETZFILE)

A three-dimensional ultrasound picture from the Voluson scanners of GE. The name of Kretz, the first maker, is still in the file. The file stores grey values as the probe measured them: by distance and two angles, like slices of an orange. A program has to bend them into straight space before measuring or showing them.

## How to recognise it

- The file starts with 16 bytes: the text `KRETZFILE 1.0` and three spaces.
- The same data can stand inside a DICOM file.
- The ending `.vol` is used by many other formats for volumes.

## Versions and variants

- Plain and compressed files. The scanner can pack the voxels by wavelets, with or without loss. No open reader for the packed files was found.
- Files for one moment, for a series over time (4D), and files with a second volume for blood flow (Doppler).
- The scanner can also save volumes that are already in straight space ("Cartesian").

## What opens it

| Program | What it does |
|---|---|
| [SlicerHeart](https://github.com/SlicerHeart/SlicerHeart) | extension of the free program 3D Slicer; reads plain files |
| [kretz](https://github.com/plooney/kretz) | tools and library for ITK that turn the volumes into straight space and other formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Page on importing pictures](https://github.com/SlicerHeart/SlicerHeart/blob/86a288f457d0f3ac037a9c2b13413f4c6585e6fc/Docs/ImageImportExport.md) in the manual of SlicerHeart, and its reader [vtkSlicerKretzFileReaderLogic.cxx](https://github.com/SlicerHeart/SlicerHeart/blob/86a288f457d0f3ac037a9c2b13413f4c6585e6fc/KretzFileReader/Logic/vtkSlicerKretzFileReaderLogic.cxx).
- [itkKretzImageIO.cxx](https://github.com/plooney/kretz/blob/c1b95834df3675819e643fa1a0a438dde8e56fed/src/itkKretzImageIO.cxx) and [itkToroidalToCartesianTransform.hxx](https://github.com/plooney/kretz/blob/c1b95834df3675819e643fa1a0a438dde8e56fed/include/itkToroidalToCartesianTransform.hxx) in the package kretz, which was made apart from SlicerHeart.
- [Paper on the package kretz](https://joss.theoj.org/papers/10.21105/joss.01063) by Looney, Stevenson and Collins (2019).
- [Thread in the forum of 3D Slicer](https://discourse.slicer.org/t/loading-of-ge-kretz-ultrasound-volumes-vol-file/808) about the files and the settings for export.

## Samples

None recorded yet.

## Original software

The scanners write the files. A program of the maker for a normal computer was not looked for.

## Related formats

- [DICOM](../d/dicom.md): may hold such a file inside.

## Technical specification

Numbers are little-endian. After the 16 bytes of recognition the file is a chain of items:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | group |
| 2 | 2 | element |
| 4 | 4 | length of the data in bytes |
| 8 | length | data |

The numbers of group and element are written here as in DICOM, in hexadecimal:

| Item | Contents |
|---|---|
| 0110,0002 | name of the patient |
| 0010,0022 | spacing of a volume in straight space, a double; SlicerHeart marks this as uncertain |
| C000,0001 | size i, 16 bits: samples along a beam |
| C000,0002 | size j, 16 bits: beams in a slice |
| C000,0003 | size k, 16 bits: slices |
| C100,0001 | distance between two samples, a double in metres |
| C200,0001 | first offset, a double, counted in samples |
| C200,0002 | second offset, a double, counted in samples |
| C300,0001 | angles φ of the slices, one double for each k |
| C300,0002 | angles θ of the beams, one double for each j |
| D000,0001 | voxels, one byte each; i runs fastest, then j, then k |
| D400,0001 | number of volumes in a series |
| D400,0002 | size of one volume |
| D400,0005 | times of the volumes |
| D600,0001 | voxels of a series |

The second volume, for blood flow, uses the same items with 02 in the upper half of the element, such as 0201 in place of 0001.

### From the beam to straight space

Let d be the distance between samples. For sample i, beam j and slice k:

- r = (first offset + i) · d
- b = −(second offset) · d, the radius on which the probe swings
- θ and φ are the two angles, measured from the middle
- x = r · sin θ
- y = −(r · cos θ − b) · sin φ
- z = b · (1 − cos φ) + r · cos θ · cos φ

The two readers find the middle of the angles in different ways. SlicerHeart takes π/2 off each angle. The package kretz takes off the mean of the first and the last angle. They also differ in the sign of y, so that one of the volumes is the mirror image of the other unless the program puts this right elsewhere.

## Open questions and notes

- The layout of the packed voxels.
- Which sign of y matches the body. Look for left and right marks before trusting a picture.
- Files can hold the name of the patient.

## Sources

- [Page on importing pictures](https://github.com/SlicerHeart/SlicerHeart/blob/86a288f457d0f3ac037a9c2b13413f4c6585e6fc/Docs/ImageImportExport.md)
- [vtkSlicerKretzFileReaderLogic.cxx](https://github.com/SlicerHeart/SlicerHeart/blob/86a288f457d0f3ac037a9c2b13413f4c6585e6fc/KretzFileReader/Logic/vtkSlicerKretzFileReaderLogic.cxx)
- [itkKretzImageIO.cxx](https://github.com/plooney/kretz/blob/c1b95834df3675819e643fa1a0a438dde8e56fed/src/itkKretzImageIO.cxx)
- [itkToroidalToCartesianTransform.hxx](https://github.com/plooney/kretz/blob/c1b95834df3675819e643fa1a0a438dde8e56fed/include/itkToroidalToCartesianTransform.hxx)
- [Paper on the package kretz](https://joss.theoj.org/papers/10.21105/joss.01063)
- [Thread in the forum of 3D Slicer](https://discourse.slicer.org/t/loading-of-ge-kretz-ultrasound-volumes-vol-file/808)
