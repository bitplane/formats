---
id: riegl-rxp
name: "RIEGL scan data (RXP, 3DD) and RiSCAN PRO project"
also_known_as: ["RXP", "3DD", "RSP"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["rxp", "3dd", "rsp"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["RIEGL"]
first_released: "<=2008"
date_basis: "sourced limit for 3DD and the project file: the maker's data sheet of 27 November 2008 names them, [RiSCAN PRO data sheet](https://unavco.knowledgebase.co/assets/648/11_DataSheet_RiSCAN_PRO_27-11-2008.pdf)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "date"]
---

# RIEGL scan data (RXP, 3DD) and RiSCAN PRO project

RIEGL makes laser scanners, which measure distances with a beam of light. RXP is the stream of data that its V-Line scanners send out and that is stored as a file. 3DD is another format for single scans that RiSCAN PRO, RIEGL's program, records. A project of RiSCAN PRO is a folder with an XML file `project.rsp`. Finished point clouds are kept in the [RIEGL database](../r/riegl-rdb.md).

## How to recognise it

By the ending. A mark at the start of the files is not described in the sources we opened. A project is a folder whose name ends in `.RiSCAN` with a file `project.rsp` in it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PDAL (open source, with RIEGL's closed library RiVLib) | reads RXP files, or the stream straight from a scanner |
| RiSCAN PRO (RIEGL) | records scans as 3DD, reads and writes 3DD, keeps the project |

PDAL can only do this with RiVLib. RIEGL gives that library to its customers.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PDAL: the reader for RXP](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.rxp.md) and [its source](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/plugins/rxp/io/RxpPointcloud.cpp)
- [RIEGL: RiVLib](https://www.riegl.com/en-uk/products/detail/rivlib): what the library gets out of the stream
- [RIEGL: RiSCAN PRO](https://www.riegl.com/en-uk/products/detail/riscan-pro)
- [Data sheet of RiSCAN PRO, 27 November 2008 (PDF)](https://unavco.knowledgebase.co/assets/648/11_DataSheet_RiSCAN_PRO_27-11-2008.pdf): commands and file types

## Samples

- [A short RXP file among PDAL's tests](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/plugins/rxp/test/data/130501_232206_cut.rxp) (not opened)

## Original software

None recorded yet.

## Related formats

- [RIEGL laser scan database](../r/riegl-rdb.md): the finished point clouds

## Technical specification

**RXP** is a binary stream of packets, and it can be compressed. How the packets are built is not public as far as we found. RiVLib turns them into events, and PDAL's source shows what they contain:

| Event | Contents |
|---|---|
| start of a scan line, upwards or downwards | marks the first shot of a line |
| end of a scan line | |
| inclination | roll and pitch of the scanner as whole numbers; one step is 0.001 of the unit that PDAL hands on |
| time pulse | says if the scanner's clock follows an outside pulse, usually of a GPS receiver |
| shot | time, start and direction of the laser beam, and the greatest distance that can be told without doubt |
| echo | one shot has none, one or several; see below |

For each echo the library gives the position in x, y and z in the scanner's own system, the distance, the time, amplitude, reflectance, deviation and background radiation, and a flag that says if the time is tied to the outside pulse.

PDAL numbers the echoes of a shot from 1.

**The project file** `project.rsp` is XML. RIEGL says that its structure is published and well documented. We did not find that description in public.

**3DD**: nothing is known to us about the layout. The data sheet names it for scans that are recorded, imported and exported, and a type 4DD next to it. It also names a library, RiSCANLib, that gives other programs access to the scan data.

## Open questions and notes

- We looked for a description of the bytes or a reader without RIEGL's library, by web search and in GitHub's list of projects, and found none.
- PDAL maps reflectance from -25 to 5 onto 0 to 65535 when it writes an intensity. These limits are PDAL's own choice, not part of the format.
- Still to find: date of RXP

## Sources

- [PDAL: the reader for RXP](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.rxp.md)
- [its source](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/plugins/rxp/io/RxpPointcloud.cpp)
- [RIEGL: RiVLib](https://www.riegl.com/en-uk/products/detail/rivlib)
- [RIEGL: RiSCAN PRO](https://www.riegl.com/en-uk/products/detail/riscan-pro)
- [Data sheet of RiSCAN PRO, 27 November 2008 (PDF)](https://unavco.knowledgebase.co/assets/648/11_DataSheet_RiSCAN_PRO_27-11-2008.pdf)
