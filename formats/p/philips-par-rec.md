---
id: philips-par-rec
name: "Philips PAR/REC"
also_known_as: ["PAR/REC"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["par", "rec"]
mime_types: []
platforms: []
developers: ["Philips"]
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
needs: ["date", "documentation", "original software"]
---

# Philips PAR/REC

An export format of Philips MRI scanners. It is a pair of files: `.PAR` is a text that describes the scan and every single picture, `.REC` holds only the pixels.

## How to recognise it

The `.PAR` file begins with comment lines that start with `#`. One of them names the export tool of the scanner and ends with the version, such as `V4.2`. Later come lines `.    name    :   value` and the headings `=== IMAGE INFORMATION DEFINITION` and `=== IMAGE INFORMATION`. The `.REC` file has no signature.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| V3 | The lines of the pictures have no bits per pixel, scan percentage, width or height; these stand once in the general part | [ITK](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/PhilipsREC/src/itkPhilipsPAR.cxx) |
| V4 | All values in the list below, up to the inversion delay | [NiBabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/parrec.py) |
| V4.1 | Added number of the b value, number of the gradient direction, contrast type, anisotropy type and the diffusion direction | [NiBabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/parrec.py) |
| V4.2 | Added the label type (tag or control, for perfusion scans) | [NiBabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/parrec.py) |

## What opens it

| Program | What it does |
|---|---|
| [NiBabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/parrec.py) | Python library; reads 4.0 to 4.2 and warns about others |
| [MRtrix3](https://github.com/MRtrix3/mrtrix3/blob/926507185805a24dd898a881b4b58d7a06f9b6bf/core/formats/par.cpp) | reads 3, 4, 4.1 and 4.2 |
| [ITK](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/PhilipsREC/src/itkPhilipsRECImageIO.cxx) | C++ library; reads 3, 4, 4.1 and 4.2. Its repository has files for coding assistants (`AGENTS.md`, `CLAUDE.md`); this reader was added in 2011 |
| [squirrel, part of NiDB](https://github.com/gbook/nidb/blob/3c181d6af78c75efc6bb518c97fd4b9b3dadfcce/src/squirrel/squirrel/parrec.cpp) | reads the text of the `.PAR` file. Its repository has files for Claude (`CLAUDE.md`), but none of the last 300 commits is marked as written with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NiBabel: parrec.py](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/parrec.py): a description at the top and the source of the reader.
- [ITK: itkPhilipsPAR.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/PhilipsREC/src/itkPhilipsPAR.cxx): another reader; the one here that shows the columns of version 3.

## Samples

- [Test files of NiBabel](https://github.com/nipy/nibabel/tree/069730f16edc2f77331bb759983d34ae5a253002/nibabel/tests/data): small `.PAR` files.
- Pairs with pixels from the same project: [phantom_EPI_asc_CLEAR_2_1.REC](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/tests/data/phantom_EPI_asc_CLEAR_2_1.REC) and [phantom_varscale.REC](https://github.com/nipy/nibabel/blob/9e67220d3bbd5f63edd84d24423a2154708f8fbb/nibabel/tests/data/phantom_varscale.REC) (221,184 bytes each), with their `.PAR` files beside them

## Original software

Not found. The scanner's own program writes the files. The titles of archive.org were searched for "Philips" together with the names of its scanners Achieva, Intera and Gyroscan.

## Related formats

- [NIfTI](../n/nifti.md), to which NiBabel turns these files, and [DICOM](../d/dicom.md), the usual format of the scanners.
- [Analyze AVW](../a/analyze-avw.md), another pair of header and pixels.

## Technical specification

**PAR, general part.** Lines that start with `.`: a name, sometimes with the unit or the allowed values in brackets, a colon and the value. They give the patient, the date, the number of slices, echoes, phases and dynamic scans, the field of view, the angle and the offset of the stack.

**PAR, picture part.** A list in comment lines names the columns. Then follows one line per picture, with values separated by blanks, in this order in version 4: slice, echo, dynamic scan, cardiac phase, kind of picture, scanning sequence, position in the REC file, bits per pixel, scan percentage, width and height, rescale intercept, rescale slope, scale slope, window centre, window width, three angles, three offsets, slice thickness, gap, display orientation, slice orientation (1 transverse, 2 sagittal, 3 coronal), fMRI status, phase of the heart cycle, two pixel distances, echo time, start time of the dynamic scan, trigger time, b value, number of averages, flip angle, heart rate, shortest and longest heartbeat, turbo factor, inversion delay.

**REC.** The pictures one after another without a header, each width × height values, unsigned, 8 or 16 bits, low byte first. "Position in the REC file" counts pictures from 0.

**Real values.** With the stored value PV, rescale slope RS, rescale intercept RI and scale slope SS of the picture:

- value shown on the console: DV = PV × RS + RI
- floating point value: FP = DV / (RS × SS)

**Axes.** The three directions are called `ap` (front to back), `fh` (foot to head) and `rl` (right to left).

## Open questions and notes

- That the pixels are always unsigned and low byte first comes from experience of the authors of NiBabel, not from a document of Philips.
- One search of the web found no description by the maker.

## Sources

- Date: no source
- [NiBabel: parrec.py](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/parrec.py)
- [ITK: itkPhilipsPAR.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/PhilipsREC/src/itkPhilipsPAR.cxx)
