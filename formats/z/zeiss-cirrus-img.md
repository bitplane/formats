---
id: zeiss-cirrus-img
name: "Zeiss Cirrus OCT raw cube (IMG)"
also_known_as: ["Cirrus IMG export"]
kinds: ["scientific or geospatial"]
extensions: ["img", "bin"]
mime_types: []
platforms: []
developers: ["Zeiss"]
first_released: ""
date_basis: "the readers give no date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Zeiss Cirrus OCT raw cube (IMG)

Raw export of Zeiss's Cirrus OCT machine for eyes: one block of grey bytes without any header. Everything else, even the size, is in the file name.

## How to recognise it

- Nothing in the file itself. The file name has eight parts joined by `_`, such as patient number, scan name with its size (`512x128`), date, time, `OD` or `OS`, serial number (`sn...`), kind of cube, and `raw.img` or `z.img`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OCT-Converter](https://github.com/marksgraham/OCT-Converter) | Python library that reads it |
| [LibOctData](https://github.com/neurodial/LibOctData) | C++ library that reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [img.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/img.py), OCT-Converter's reader
- [cirrus_rawread.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/cirrus_raw/cirrus_rawread.cpp), LibOctData's reader

## Samples

None recorded yet.

## Original software

Not found. The machine writes the files. The titles of archive.org were searched for "Cirrus" together with "Zeiss".

## Related formats

- [DICOM](../d/dicom.md): the machine's other export, not described here
- [Heidelberg Spectralis raw export (VOL)](../h/heidelberg-vol.md), [Topcon OCT file (FDA, FDS)](../t/topcon-fda-fds.md), [Optovue OCT raw file](../o/optovue-oct.md), [Bioptigen OCT file](../b/bioptigen-oct.md): files of other OCT machines

## Technical specification

The file is width x depth x number of slices unsigned bytes.

- Width and number of slices are in the file name, for example `512x128`. The depth is the file size divided by both; 1024 is common.
- LibOctData reads each slice row by row, with the width changing fastest. It turns every slice by 180 degrees and takes the last slice in the file as the first.
- LibOctData gives a cube 6 x 6 x 2 mm in all cases.

A second file whose name ends in `_lslo.bin` holds the picture of the back of the eye: raw bytes, in 512 rows.

## Open questions and notes

- The two readers differ. OCT-Converter by default takes 1024 bytes as one column and 512 columns as a slice, which is another order than LibOctData's. Its "interlaced" mode splits these columns into halves of 512 bytes for two neighbouring slices, which gives rows of 512 again. No sample was opened to settle this.

## Sources

- [img.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/img.py)
- [cirrus_rawread.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/cirrus_raw/cirrus_rawread.cpp)
