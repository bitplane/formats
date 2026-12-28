---
id: topcon-fda-fds
name: "Topcon OCT file (FDA, FDS)"
also_known_as: ["FOCT", "Topcon 3D OCT file"]
kinds: ["scientific or geospatial"]
extensions: ["fda", "fds"]
mime_types: []
platforms: []
developers: ["Topcon"]
first_released: "<=2015"
date_basis: "copyright year of UOCTE, the oldest reader found"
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

# Topcon OCT file (FDA, FDS)

Files of Topcon's OCT machines, which scan the back or the front of the eye in depth. A file holds the depth slices, a colour photograph of the eye, and often the layer lines the machine has found.

## How to recognise it

- The file starts with `FOCT`, then `FDA` or `FAA`.
- After 15 bytes come named blocks. Their names start with `@`, for example `@IMG_JPEG` or `@IMG_FUNDUS`.

## Versions and variants

- `.fda`: slices are normally stored as JPEG 2000 in `@IMG_JPEG`.
- `.fds`: slices are stored as plain 16-bit values in `@IMG_SCAN_03`.
- OCT-Converter says that `FDA` stands for "macula" and `FAA` for "external" fixation.

## What opens it

| Program | What it does |
|---|---|
| [OCT-Converter](https://github.com/marksgraham/OCT-Converter) | Python library for `.fda` and `.fds` |
| [UOCTE](https://github.com/TSchlosser13/UOCTE) | Viewer for `.fda`; a continuation of the original project |
| [LibOctData](https://github.com/neurodial/LibOctData) | C++ library for `.fda` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [load_topcon.cpp](https://github.com/TSchlosser13/UOCTE/blob/3a7c8dfbdc3f6086090372067ae98a7e95c6868f/src/io/load_topcon.cpp), UOCTE's reader
- [fda.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/fda.py) and [fda_binary.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/binary_structs/fda_binary.py), OCT-Converter's reader, based on UOCTE's description
- [fds.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/fds.py) and [fds_binary.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/binary_structs/fds_binary.py), the reader for `.fds`
- [topconread.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/topcon/topconread.cpp), LibOctData's reader, which also thanks UOCTE for the description

## Samples

None recorded yet.

## Original software

Not found. The machine writes the files. The titles of archive.org were searched for the maker's name, for programs only.

## Related formats

- [JPEG 2000 codestream](../j/jpeg-2000-codestream.md): the compression of the pictures in `.fda`
- [Heidelberg E2E file](../h/heidelberg-e2e.md), [Zeiss Cirrus OCT raw cube (IMG)](../z/zeiss-cirrus-img.md), [Bioptigen OCT file](../b/bioptigen-oct.md), [Optovue OCT raw file](../o/optovue-oct.md): files of other OCT machines

## Technical specification

All numbers are little-endian. The three readers found go back to the same work of reverse engineering, so they aren't independent.

The file header has 15 bytes: `FOCT`, `FDA` or `FAA`, and two 32-bit numbers, 2 and 1000. Then blocks follow:

| Size | Content |
| --- | --- |
| 1 | Length of the name; 0 ends the file |
| n | Name |
| 4 | Size of the data |
| size | Data |

**@IMG_JPEG**, the slices:

| Size | Content |
| --- | --- |
| 1 | Scan type: 0 one line, 1 circle, 2 volume, 3 radial, 7 seven lines, 11 crossing lines |
| 4 + 4 | Not known |
| 4 | Width |
| 4 | Height |
| 4 | Number of slices |
| 4 | Not known, 0xA02 |
| | For each slice: a 32-bit size and a grey JPEG 2000 stream |

**@IMG_FUNDUS**, the colour photograph: width, height, bits (24), number of pictures (1), an unknown number, size, all 32 bits, then a JPEG 2000 stream with red and blue exchanged. **@IMG_TRC_02** has the same layout for a grey picture, but the unknown number is one byte. **@IMG_PROJECTION** is a view of the volume from above, 8 bits.

**@IMG_SCAN_03** in `.fds`: scan type (1 byte), width, height, bits, slices (32 bits each), a format byte, size (32 bits), then 16-bit values, x changing fastest. **@IMG_OBS** is the photograph: width, height, bits, slices, a format byte, size, then blue, green and red bytes for each pixel.

**@CONTOUR_INFO**, a layer line: name (20 bytes, for example `MULTILAYERS_1`), type (16 bits), width, number of slices, size (32 bits each), then one value for each column of each slice. For type 0 the values are 16-bit integers that count pixels from the bottom of the slice. For type 0x100, used for the front of the eye, they are 64-bit floats.

**@PARAM_SCAN_04** has three 32-bit numbers and then three 64-bit floats: scan size in x and y in mm, and depth resolution in micrometres. **@CAPTURE_INFO_02** starts with a byte for the eye (0 right, 1 left) and later gives the scan date as six 16-bit numbers. **@PATIENT_INFO_02** holds number, names, sex and birth date.

## Open questions and notes

- `@IMG_MOT_COMP_03` holds slices corrected for eye movement, as 16-bit values. OCT-Converter lets the pixels start 16 bytes earlier than UOCTE. UOCTE's reading fits the size field and OCT-Converter's own layout of the older block `@IMG_MOT_COMP_02`.
- Names in a newer block, `@PATIENT_INFO_03`, are scrambled.
- The lines are stored in the opposite order of the slices: all three readers put the last line first.

## Sources

- [load_topcon.cpp](https://github.com/TSchlosser13/UOCTE/blob/3a7c8dfbdc3f6086090372067ae98a7e95c6868f/src/io/load_topcon.cpp)
- [fda.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/fda.py)
- [fda_binary.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/binary_structs/fda_binary.py)
- [fds.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/fds.py)
- [fds_binary.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/binary_structs/fds_binary.py)
- [topconread.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/topcon/topconread.cpp)
