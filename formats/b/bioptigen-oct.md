---
id: bioptigen-oct
name: "Bioptigen OCT file"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["oct"]
mime_types: []
platforms: []
developers: ["Bioptigen"]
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

# Bioptigen OCT file

File of Bioptigen's OCT scanners, which record slices through tissue such as the eye. It is a list of named fields, followed by the frames.

## How to recognise it

- The first four bytes are A5 A7 7D 0C.
- After two more bytes comes a 32-bit 11 and the word `FRAMEHEADER`.
- [Optovue](../o/optovue-oct.md) uses the same file ending for files without a header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OCT-Converter](https://github.com/marksgraham/OCT-Converter) | Python library that reads it |
| [LibOctData](https://github.com/neurodial/LibOctData) | C++ library that reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [boct.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/boct.py) and [boct_binary.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/binary_structs/boct_binary.py), OCT-Converter's reader
- [octfileread.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/oct/octfileread.cpp), LibOctData's reader

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for the maker's name. The web archive's index of bioptigen.com has no saved program either.

## Related formats

- [Optovue OCT raw file](../o/optovue-oct.md): another maker's format with the same file ending
- [Topcon OCT file (FDA, FDS)](../t/topcon-fda-fds.md), [Heidelberg E2E file](../h/heidelberg-e2e.md), [Zeiss Cirrus OCT raw cube (IMG)](../z/zeiss-cirrus-img.md): files of other OCT machines

## Technical specification

All numbers are little-endian. After the four signature bytes and a 16-bit version, everything is made of fields:

| Size | Content |
| --- | --- |
| 4 | Length of the name |
| n | Name |
| 4 | Length of the value |
| m | Value |

The value of `FRAMEHEADER` and of each `FRAMEDATA` is itself a list of fields. An empty name, four zero bytes, ends a list.

| Field in FRAMEHEADER | Type | Meaning |
| --- | --- | --- |
| `FRAMECOUNT` | integer | Number of frames |
| `LINECOUNT` | integer | Depth lines in a frame, its width |
| `LINELENGTH` | integer | Values in a depth line, its height |
| `SAMPLEFORMAT` | integer | 1 for 8-bit, 2 for 16-bit values |
| `DESCRIPTION` | text | |
| `XMIN`, `XMAX`, `YMIN`, `YMAX` | float64 | Range of the axes |
| `XCAPTION`, `YCAPTION` | text | Names of the axes |
| `SCANTYPE` | integer | 0 linear, 1 rectangle, 3 radial |
| `SCANDEPTH`, `SCANLENGTH`, `AZSCANLENGTH`, `ELSCANLENGTH` | float64 | Sizes of the scan |
| `OBJECTDISTANCE`, `SCANANGLE` | float64 | |
| `SCANS`, `FRAMES` | integer | Scans at one place, places |
| `DOPPLERFLAG` | integer | |

| Field in FRAMEDATA | Type | Meaning |
| --- | --- | --- |
| `FRAMEDATETIME` | 8 x 16 bits | Year, month, weekday, day, hour, minute, second, millisecond |
| `FRAMETIMESTAMP` | 8 bytes | OCT-Converter reads a float, LibOctData an integer |
| `FRAMELINES` | integer | Depth lines in this frame |
| `FRAMESAMPLES` | 8 or 16 bits each | The picture, one depth line after the other |

## Open questions and notes

- OCT-Converter reads 16-bit files only and expects the fields in a fixed order; LibOctData looks them up by name.
- LibOctData takes the day from the place where OCT-Converter has the weekday, and marks the line as doubtful.

## Sources

- [boct.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/boct.py)
- [boct_binary.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/binary_structs/boct_binary.py)
- [octfileread.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/oct/octfileread.cpp)
