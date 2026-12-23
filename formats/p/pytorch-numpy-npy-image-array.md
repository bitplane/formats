---
id: pytorch-numpy-npy-image-array
name: "PyTorch / NumPy NPY image array"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["npy"]
mime_types: []
platforms: []
developers: ["NumPy project"]
first_released: "~2007"
date_basis: "estimate, with a sourced limit of >=2006"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# PyTorch / NumPy NPY image array

The file format of NumPy, a Python library for arrays of numbers. A file holds one array, which can be a picture.

## How to recognise it

Begins with the byte `93` and the text `NUMPY`.

## Versions and variants

| Version | What changed |
|---|---|
| 1.0 | first version |
| 2.0 | the header can be longer than 65,535 bytes |
| 3.0 | the header is UTF-8 text |

From [NumPy's documentation](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html). A `.npz` file is a ZIP file of `.npy` files.

## What opens it

| Program | What it does |
|---|---|
| NumPy | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NumPy: `numpy.lib.format`](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html), the full layout

## Samples

None recorded yet.

## Original software

- [NumPy](https://numpy.org/), open source

## Related formats

None known.

## Technical specification

After the signature come the version and the length of the header, low byte first. The header is text in the form of a Python dictionary: the number type, the order of the axes, and the size in each direction. The numbers follow, not compressed. Nothing says whether an array is a picture, or which axis is width, height or colour.

## Open questions and notes

- No link between this format and PyTorch was found in the sources read.

## Sources

- Date: <https://en.wikipedia.org/wiki/NumPy>
- <https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html>
