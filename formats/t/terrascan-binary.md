---
id: terrascan-binary
name: "TerraScan binary points"
also_known_as: ["TerraSolid BIN", "TerraScan BIN"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Terrasolid"]
first_released: "2001"
date_basis: "the older of the two version numbers in the file, 20010712, reads as a date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# TerraScan binary points

A binary list of points from laser scanning, mostly from aircraft. It is the own format of TerraScan, a program by Terrasolid that sorts such points into ground, plants, buildings and other classes. Each point has its class, its flight line and its echo, and the file can add time and colour.

## How to recognise it

- The first four bytes are 56 (hex 38 00 00 00), the size of the header.
- Bytes 8 to 11 hold the number 970401 (hex A1 CE 0E 00) and bytes 12 to 15 the text `CXYZ`.
- The ending `.bin` says nothing, since very many formats use it.

## Versions and variants

| Version in the file | Size of a point | Remark |
|---|---|---|
| 20010712 | 16 bytes | older; class, flight line and echo in fewer bits |
| 20020715 | 20 bytes | newer; the only one that FME writes |

Terrasolid also names a format "Fast Binary" for TerraScan. It was not looked into.

## What opens it

| Program | What it does |
|---|---|
| [PDAL](https://pdal.io/) | reads the files |
| [LAStools](https://github.com/LAStools/LAStools) | its library LASlib reads and writes them |
| FME | commercial program by Safe Software that reads both versions and writes the newer one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Page of the reader](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.terrasolid.md) in the manual of PDAL, with [TerrasolidReader.cpp](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/io/TerrasolidReader.cpp) and [TerrasolidReader.hpp](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/io/TerrasolidReader.hpp).
- [lasreader_bin.cpp](https://github.com/LAStools/LAStools/blob/9e20e3dd0daf95df08ecebeb1f58569c50aaab82/LASlib/src/lasreader_bin.cpp) and [laswriter_bin.cpp](https://github.com/LAStools/LAStools/blob/9e20e3dd0daf95df08ecebeb1f58569c50aaab82/LASlib/src/laswriter_bin.cpp), reader and writer of LASlib, made apart from PDAL.
- [Page of FME on TerraScan files](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/terrascan/terrascan.htm).
- The maker's user guide for TerraScan described the format; the address given in the code of PDAL no longer exists.

## Samples

None recorded yet.

## Original software

[TerraScan](https://terrasolid.com/products/terrascan/) is a commercial program for Windows.

## Related formats

- [LAS and LAZ point cloud](../l/las-lidar.md): the open format that is mostly used today.

## Technical specification

All numbers are little-endian.

### Header

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the header, 56 |
| 4 | 4 | version, 20010712 or 20020715 |
| 8 | 4 | 970401, a fixed number for recognition |
| 12 | 4 | text `CXYZ` |
| 16 | 4 | number of points |
| 20 | 4 | units: steps in one metre |
| 24 | 24 | origin x, y, z, three doubles |
| 48 | 4 | not 0: each point has a time |
| 52 | 4 | not 0: each point has a colour |

### Point, version 20020715

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | x, y, z, three signed 32-bit integers |
| 12 | 1 | class |
| 13 | 1 | echo |
| 14 | 1 | flag |
| 15 | 1 | mark |
| 16 | 2 | flight line |
| 18 | 2 | intensity |

### Point, version 20010712

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | class |
| 1 | 1 | flight line |
| 2 | 2 | echo in the upper two bits, intensity in the lower 14 |
| 4 | 12 | x, y, z, three signed 32-bit integers |

After either form come four bytes with the time, if the header says so, and then four bytes with red, green, blue and one unused byte, if the header says so.

- **Position:** real value = (stored value − origin) / units.
- **Echo:** 0 the only echo of a pulse, 1 the first of several, 2 one in between, 3 the last.
- **Time:** an unsigned integer in steps of 0.0002 seconds. LASlib takes it as seconds of the GPS week.
- **Class:** the numbers are the user's own; the format does not fix their meaning.

## Open questions and notes

- For the older version PDAL steps over 16 bytes for each point but takes echo and the three numbers of the position from single bytes. This looks like a slip in PDAL; the layout above follows LASlib.
- The meaning of the bytes for flag and mark was not found.

## Sources

- [Page of the reader](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.terrasolid.md)
- [TerrasolidReader.cpp](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/io/TerrasolidReader.cpp)
- [TerrasolidReader.hpp](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/io/TerrasolidReader.hpp)
- [lasreader_bin.cpp](https://github.com/LAStools/LAStools/blob/9e20e3dd0daf95df08ecebeb1f58569c50aaab82/LASlib/src/lasreader_bin.cpp)
- [laswriter_bin.cpp](https://github.com/LAStools/LAStools/blob/9e20e3dd0daf95df08ecebeb1f58569c50aaab82/LASlib/src/laswriter_bin.cpp)
- [Page of FME on TerraScan files](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/terrascan/terrascan.htm)
