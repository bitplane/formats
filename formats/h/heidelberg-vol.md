---
id: heidelberg-vol
name: "Heidelberg Spectralis raw export (VOL)"
also_known_as: ["HEYEX raw export", "HSF-OCT file"]
kinds: ["scientific or geospatial"]
extensions: ["vol"]
mime_types: []
platforms: []
developers: ["Heidelberg Engineering"]
first_released: "<=2010"
date_basis: "year of the ImageJ plug-in that reads it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# Heidelberg Spectralis raw export (VOL)

Export file of the HEYEX software for Heidelberg Engineering's Spectralis OCT machine. It holds depth slices of the eye as floating-point numbers, a grey picture of the back of the eye and the layer lines.

## How to recognise it

- The file starts with `HSF-OCT-` and a three-digit version, for example `HSF-OCT-103`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [eyepy](https://github.com/MedVisBonn/eyepy) | Python library that reads it |
| [Heyex Raw plug-in for ImageJ](https://imagej.net/ij/plugins/heyex/index.html) | Reads versions 101 to 103, says its author |
| [LibOctData](https://github.com/neurodial/LibOctData) | C++ library that reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vol_reader.py](https://github.com/MedVisBonn/eyepy/blob/532c0f57501a0b61e03b0cf26055721a00b72d10/src/eyepy/io/he/vol_reader.py), eyepy's reader, with notes on each field
- [HeyexImport.m](https://github.com/halirutan/HeyexImport/blob/c2253e341c150fbaa1d151d91285826b462a180d/HeyexImport/HeyexImport.m), reader for Mathematica by Patrick Scheibe
- [volReader.py](https://github.com/ayl/heyexReader/blob/73aa32cf7aa283446aee1be8808651598052bc26/heyexReader/volReader.py), Python reader by Aaron Y. Lee
- [volread.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/he_vol/volread.cpp), LibOctData's reader

## Samples

None recorded yet.

## Original software

- HEYEX (Heidelberg Eye Explorer)

## Related formats

- [Heidelberg E2E file](../h/heidelberg-e2e.md): the program's own file
- [Topcon OCT file (FDA, FDS)](../t/topcon-fda-fds.md), [Zeiss Cirrus OCT raw cube (IMG)](../z/zeiss-cirrus-img.md): files of other OCT machines

## Technical specification

All numbers are little-endian. The four readers named above agree on the positions. Parts of the file:

1. file header, 2048 bytes
2. picture of the back of the eye (SLO), one byte for each pixel
3. slices, each a header followed by its pixels

**File header**

| Offset | Type | Content |
| --- | --- | --- |
| 0 | 12 bytes | Version, `HSF-OCT-xxx` |
| 12 | int32 | Width of a slice (depth lines) |
| 16 | int32 | Number of slices |
| 20 | int32 | Height of a slice (values in a depth line) |
| 24 | float64 | Pixel width in a slice, mm |
| 32 | float64 | Distance between slices, mm |
| 40 | float64 | Pixel height in a slice, mm |
| 48 | int32 x 2 | Width and height of the SLO picture |
| 56 | float64 x 2 | Pixel width and height of the SLO picture, mm |
| 72 | int32 | Field of the SLO picture, degrees |
| 76 | float64 | Focus, dioptres |
| 84 | 4 bytes | `OD` right eye, `OS` left eye |
| 88 | int64 | Time of the exam, in steps of 100 ns since 1601 |
| 96 | int32 | Scan pattern |
| 100 | int32 | Size of a slice header |
| 104 | 16 bytes | Scan number |
| 120 | 16 bytes | Number of the reference scan |
| 136 | int32 | Patient key |
| 140 | 21 bytes | Patient number |
| 164 | float64 | Birth date, days since 30 December 1899 |
| 172 | int32 | Visit key |
| 176 | 24 bytes | Visit number |
| 200 | float64 | Visit date, days |
| 208 | int32 x 2 | Type and offset of a thickness grid |
| 224 | | Name of the program |

Scan patterns are 1 line, 2 circle, 3 volume, 4 fast volume, 5 radial and 6 radial with circles; the last is known to LibOctData only.

**Slice header**

| Offset | Type | Content |
| --- | --- | --- |
| 0 | 12 bytes | Version, starts with `HSF-BS-` |
| 12 | int32 | Size of the header |
| 16 | float64 x 4 | Start x, start y, end x, end y in the SLO picture, mm. For a circle the second pair is its centre |
| 48 | int32 | Number of layer lines |
| 52 | int32 | Offset of the layer lines in this header, 256 |
| 56 | float32 | Quality |
| 60 | int32 | Shift |
| 64 | float32 x 6 | Transform |
| 256 | float32 | Layer lines, each with one height for every column |

The pixels start after the full header size: 32-bit floats, row by row from the top, brightness from 0 to 1. Values near the largest float mean "no data", in pixels and lines. The readers show the fourth root of the value, because the plain values look almost black.

## Open questions and notes

- HEYEX also exports XML files with separate pictures. They aren't described here.

## Sources

- Date: [Heyex Raw plug-in for ImageJ](https://imagej.net/ij/plugins/heyex/index.html)
- [vol_reader.py](https://github.com/MedVisBonn/eyepy/blob/532c0f57501a0b61e03b0cf26055721a00b72d10/src/eyepy/io/he/vol_reader.py)
- [HeyexImport.m](https://github.com/halirutan/HeyexImport/blob/c2253e341c150fbaa1d151d91285826b462a180d/HeyexImport/HeyexImport.m)
- [volReader.py](https://github.com/ayl/heyexReader/blob/73aa32cf7aa283446aee1be8808651598052bc26/heyexReader/volReader.py)
- [volread.cpp](https://github.com/neurodial/LibOctData/blob/6a6f667e8c9c740867c8eaa76b10e31845dccd38/octdata/import/he_vol/volread.cpp)
