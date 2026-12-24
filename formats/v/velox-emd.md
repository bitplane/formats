---
id: velox-emd
name: "Velox EMD"
also_known_as: ["Thermo Fisher EMD", "FEI EMD"]
kinds: ["scientific or geospatial"]
extensions: [".emd"]
mime_types: []
platforms: []
developers: ["FEI", "Thermo Fisher Scientific"]
first_released: "<=2018"
date_basis: "sourced limit: the release notes of HyperSpy, version 1.4.0, which added a reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Velox EMD

Pictures and X-ray maps from Velox, the program for the electron microscopes of FEI, now Thermo Fisher Scientific. The container is [HDF5](../h/hdf5.md). Apart from container and extension it has little in common with [Electron Microscopy Dataset (EMD)](../b/berkeley-emd.md).

## How to recognise it

An HDF5 file with a data set `Version` at the root that holds JSON text, and the pictures under `Data/Image`.

## Versions and variants

Files from version 11 on have no group `Operations`. In "pruned" files the map of spectra is kept in a form that RosettaSciIO can't read.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/emd.rst) | reads pictures, spectra and maps |
| [openNCEM](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/emdVelox.py) | reads pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [emd.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/emd.rst), the notes of RosettaSciIO on both EMD formats
- [emdVelox.py](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/emdVelox.py), the reader of openNCEM

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the two readers. Each measurement is a group with a name of 32 hexadecimal digits, below the group for its kind.

| Item | Contents |
|---|---|
| `Data/Image/<id>/Data` | pictures: height, width, number of frames |
| `Data/Image/<id>/Metadata` | one column of bytes for each frame: JSON text in UTF-8, filled up with zeros |
| `Data/Spectrum` | single spectra |
| `Data/SpectrumStream` | the X-ray events of a map in the order they came |
| `Data/SpectrumImage` | the settings of a map |
| `Operations`, `Displays`, `Presentation`, `Features` | how the program shows the measurements |

In the JSON text `BinaryResult` has the size of a pixel, its unit and the offset. A Fourier transform is stored with pairs of 32-bit floats, real and imaginary part. Only one half of it is there, and zero is not in the centre.

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of HyperSpy](https://hyperspy.org/hyperspy-doc/current/changes.html)
- Layout: [_emd_velox.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/emd/_emd_velox.py), the reader of RosettaSciIO
- [emd.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/emd.rst)
- [emdVelox.py](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/emdVelox.py)
