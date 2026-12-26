---
id: pinpoint-srf-smf
name: "PinPoint point cloud (SRF, SMF)"
also_known_as: ["PinPoint project", "PinPoint scan"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["srf", "smf"]
mime_types: []
platforms: ["Windows"]
developers: []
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
needs: ["second reader", "samples", "developer", "specification"]
---

# PinPoint point cloud (SRF, SMF)

Projects of the laser-scan program PinPoint with the points of all scan positions. The file with the ending holds little or nothing itself. The points lie in a folder beside it.

## How to recognise it

`X.smf` is a JSON text. Beside `X.srf` stands a folder `X.srf.data` with a JSON text `ScanProject.json`. The JSON has a list `ScanPositions` or `DataObjects`.

## Versions and variants

- **SRF:** list `ScanPositions`, one file of points per position in `PointClouds/Input`.
- **SMF:** list `DataObjects`, files named after an id.
- **Files of points:** an older form with named channels one after another, and a newer one with a list of sections and Snappy compression.

## What opens it

| Program | What it does |
|---|---|
| [PclIO](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/PinPoint/PinPointDocument.cs) (C#, partly AI-written) | reads both; found out from files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PinPointDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/PinPoint/PinPointDocument.cs) and [PinPointPackedLayout.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/PinPoint/PinPointPackedLayout.cs)
- [Table of formats](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/docs/format-support.md) of the same library

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Leica project file (LGS, LGSx)](../l/leica-lgs.md), [FARO FLS laser scan](../f/faro-fls.md) and [Zoller + Fröhlich scan (ZFS)](../z/zoller-froehlich-zfs.md), scans of other programs
- [SRF (Garmin vehicle)](../s/srf-garmin-vehicle.md), [SURFMODL data file (SRF)](../s/surfmodl-srf.md), [Sony SRF](../s/sony-srf.md) and [SMF (Simple Model Format of QSlim)](../s/simple-model-format-smf.md), other files with these endings

## Technical specification

Numbers have the low byte first.

### Project

`ProjectHeader.projectName` is the name.

| | SRF | SMF |
|---|---|---|
| List | `ScanPositions[]` | `DataObjects[]` |
| Entry | `ScanPosHeader` with a name, an id (`hash`) and a matrix `sop` | `HashId`, and `Locations[]` with a `HashId` and a matrix `Pose` |
| Points | `X.srf.data/PointClouds/Input/<name>_<hash>/<name>.bin` | `X.smf.data/<HashId>.bin` |

The matrix has 12 or 16 numbers, row by row. The numbers 3, 7 and 11, counted from 0, are the shift. A value can also be wrapped as `{"value": …}`.

### Points, form with channels

From offset 12 on the channels follow one another:

| Size | Meaning |
|---|---|
| 4 | length of the name |
| n | name |
| 4 | type, not used by the reader |
| 8 | length of the data |
| n | data; the first 6 bytes for `Points` and 7 for all others are a mark |

| Channel | Per point |
|---|---|
| `Points` (always first) | three 32-bit floats |
| `Colors`, `RGB` or `RGB8` | 4 bytes: red, green, blue, one more |
| `Normals` | three 32-bit floats |
| `Intensity`, or a name that begins with `Intensities` | 1 byte |

### Points, form with sections

The head has 24 bytes: 8 unknown bytes, the number 1 and the number of sections, 64 bits each. Then come entries of 20 bytes: id (32 bits), offset and length (64 bits each). The sections fill the file without gaps.

- **Section 2:** names of the channels in the form of CBOR: a list `PropertyTable`, each entry with a `name`, which again is a group whose `value` is the name of the channel.
- **Section 5:** a 64-bit 0, the number of points in 64 bits, then for each channel, in the order of section 2, the packed length in 64 bits and a Snappy stream.

| Channel | Bytes per point |
|---|---|
| `Points` | 12, three 32-bit floats |
| `Normals` | 12 |
| `RGB8` | 3 |
| `Intensities8` | 1 |
| `FilterBits` | 1; not 0 seems to mean a filtered point |
| `RowColIndex` | not read |

## Open questions and notes

- All of this rests on one reader, whose authors worked from files. They call the meaning of `FilterBits` unproved.
- The program is counted here to Leica only after a web search; the maker's page could not be read. So the field for the maker is empty.
- Still to find: the maker's own words on the files
- Still to find: meaning of the filter bits

## Sources

- Date: no source
- [PclIO: PinPointDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/PinPoint/PinPointDocument.cs), [PinPointPackedLayout.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/PinPoint/PinPointPackedLayout.cs), [format-support.md](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/docs/format-support.md)
