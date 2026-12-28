---
id: faro-fls
name: "FARO FLS laser scan"
also_known_as: ["FARO SCENE scan", "FARO Laser Scan"]
kinds: ["3D model or scene"]
extensions: ["fls", "fws", "lsproj"]
mime_types: []
platforms: ["Windows"]
developers: ["FARO"]
first_released: "<=2015"
date_basis: "sourced limit: [Navisworks 2015](https://help.autodesk.com/cloudhelp/2015/ENU/Navisworks/files/GUID-13CE4AC7-A431-4701-B009-0ECB5687C92D.htm) lists the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# FARO FLS laser scan

The laser scanners of FARO store a scan as an FLS file, and FARO's program SCENE works with it. The scanner turns once around itself while a mirror sweeps up and down. The file therefore keeps a grid of distances instead of points: each place in the grid stands for one direction.

## How to recognise it

FLS is a compound file, the container that old Word documents use too (first bytes D0 CF 11 E0 A1 B1 1A E1). Inside are streams with names such as `Main` and `Scans/1/Dist0`. A scan can also be a folder with files of these names.

## Versions and variants

| Ending | Content |
|---|---|
| fls | one scan |
| fws | a workspace of SCENE that joins scans; no layout found |
| lsproj | a project exported from SCENE for other programs; no layout found |

## What opens it

| Program | What it does |
|---|---|
| PclIO | Library for .NET; reads FLS files and scan folders, which it calls experimental. |
| FARO SCENE, Navisworks | Closed programs. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FARO describes its programming library, not the file: [Developer Manual for the FARO LS SDK](https://knowledge.faro.com/Software/FARO_SCENE/SCENE/Developer_Manual_for_the_FARO_LS_SDK?mt-view=f1). The last version of that library came out on 16 February 2022.
- PclIO reads the scans without this library: [FaroFlsDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Faro/FaroFlsDocument.cs) and its [table of formats](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/README.md). The repository also holds instructions for AI coding tools, so parts of the code may have been written by one.
- FARO tells what the project file is: [Export a Project .lsproj File in SCENE](https://knowledge.faro.com/Software/FARO_SCENE/SCENE/Export_a_Project_.lsproj_File_in_SCENE).
- Autodesk lists the endings that [Navisworks 2015](https://help.autodesk.com/cloudhelp/2015/ENU/Navisworks/files/GUID-13CE4AC7-A431-4701-B009-0ECB5687C92D.htm) opens.

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "FARO" together with "SCENE" and "scanner", and have only manuals and films. The maker's site refuses automated readers and was not opened.

## Related formats

- [Autodesk ReCap RCS and RCP](../a/autodesk-recap.md): ReCap turns such scans into its own format.
- [Leica Cyclone point clouds (PTS, PTX)](../l/leica-pts-ptx.md): exchange formats for scans in a grid.

## Technical specification

All of this comes from one reader, PclIO.

### Parameters

A text stream called `Main`, `Params` or `Scans/1/Params` gives the settings, each as `Name "..." Value ...` or as `name = value`.

| Name | Meaning |
|---|---|
| ScannerModel, ScannerSerNo | the scanner |
| NumRows or TotalNumRows | number of rows |
| NumCols | number of columns |
| RowStartAngle, RowEndAngle | lowest and highest angle in radians |
| ColEndAngle | angle of the whole turn in radians |
| StorageDistFact | steps of the stored distance in one metre |

### Streams with values

They stand in `Scans/1/`, or at the top of the file.

| Stream | Content |
|---|---|
| Dist0, Dist1 | distances |
| Color0, Color1 | colours |
| Grey0, Grey1 | brightness of the laser's return |

The stream with a 0 has the first half of the columns, the one with a 1 the second half. A stream may be packed with gzip. It can start with a line of text that names the coding and ends in `{` and a blank:

- distances: `DataMode 26 DistDataFormat 1 Scan2DataBase` and the number of values;
- colours and brightness: `ColorDataFormat 1 Scan2DataBase` and the number of values.

Such a stream ends with a line feed and `}`. Its values run down one column after another. Each is the difference to the value before it, and every column starts again from 0. A difference takes one byte or more:

| Byte | Bits 0 and up | Highest bits |
|---|---|---|
| first | 6 bits, the lowest of the number | bit 6: minus; bit 7: another byte follows |
| others | 7 bits, each time the next higher ones | bit 7: another byte follows |

- **Distance:** the value divided by StorageDistFact is the distance in metres.
- **Colour:** the bits of the three parts are mixed. Bit k of red is bit 3k of the value, bit k of green is 3k + 1 and bit k of blue is 3k + 2.
- **Brightness:** 0 to 2047.

Without the line of text, the reader takes plain values: 2 bytes for a distance in millimetres (0 and 65,535 mean no return), 3 bytes for red, green and blue, and 1 byte for brightness.

### Scan folder

The folder has a file `ScanDataStream0` with one record for each place in the grid. PclIO takes the first 2 bytes as distance in millimetres and the next 2 as brightness. It warns that this is an assumption.

### From grid to points

With r as distance, the direction follows from row and column, both counted from 0:

- height angle e = RowStartAngle + row / rows · (RowEndAngle − RowStartAngle)
- turn a = column / columns · ColEndAngle
- x = r · cos e · sin a, y = r · cos e · cos a, z = r · sin e

z points up. PclIO leaves out distances below 0.1 m and above 350 m.

## Open questions and notes

- Where the scanner stood and how it leaned is not read by PclIO, and nothing was found about where the file keeps it.
- Codings other than the one with `DataMode 26` are not described.
- The other readers that a search found all use FARO's own library.

## Sources

- [Developer Manual for the FARO LS SDK](https://knowledge.faro.com/Software/FARO_SCENE/SCENE/Developer_Manual_for_the_FARO_LS_SDK?mt-view=f1)
- [FaroFlsDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Faro/FaroFlsDocument.cs)
- [table of formats](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/README.md)
- [Export a Project .lsproj File in SCENE](https://knowledge.faro.com/Software/FARO_SCENE/SCENE/Export_a_Project_.lsproj_File_in_SCENE)
- [Navisworks 2015](https://help.autodesk.com/cloudhelp/2015/ENU/Navisworks/files/GUID-13CE4AC7-A431-4701-B009-0ECB5687C92D.htm)
