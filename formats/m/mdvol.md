---
id: mdvol
name: "Space Volume Type 1 (mdvol)"
also_known_as: ["Mark Dow volume"]
kinds: ["scientific or geospatial"]
extensions: ["vol"]
mime_types: []
platforms: ["Windows"]
developers: ["Mark Dow"]
first_released: "2001"
date_basis: "date in the description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["second reader"]
---

# Space Volume Type 1 (mdvol)

The volume format of Space, a free Windows program for looking at and changing 3D data such as MRI and CT scans. The header has 10,000 bytes, most of it text that explains the format to whoever finds the file. Mark Dow designed the format. He wrote the program with Greg Scott, partly at the University of Oregon.

## How to recognise it

- The file starts with `mdvol1`. Other types from the same program also start with `mdvol`.
- The header has the text that describes the format, starting at byte 49

## Versions and variants

This page describes type 1, the shortest and simplest one. All versions of Space can read it. The [specification](https://web.archive.org/web/20051214235129/http://lcni.uoregon.edu/~mark/Space_software/Space_documentation/File_format_specification.html) says that there are more types. They differ in the length of the header and in the values for display. They have a colour table for `i08`. Their layout was not found.

The [change history](https://web.archive.org/web/20051214233607/http://lcni.uoregon.edu/~mark/Space_software/change_history.html) says that Space can read and write `.vol` files with 16-bit values since 15 September 2004, and files packed with gzip (`.gz`) since 15 July 2005.

## What opens it

| Program | What it does |
|---|---|
| Space (Windows 98, 2000 and XP) | the program itself; reads and writes |

No open reader was found. A writer for Matlab is linked below.

This comes from the program's own pages. No files have been opened to test it.

## Documentation

- [.vol file format specifications](https://paulbourke.net/dataformats/vol/), Mark Dow's description of January 2001 on Paul Bourke's site
- [Space Volume Type 1](https://web.archive.org/web/20051214235129/http://lcni.uoregon.edu/~mark/Space_software/Space_documentation/File_format_specification.html), the specification on the author's own site, May 2004, archived in 2005
- [write_Space_volume.m](https://web.archive.org/web/20051231055325/http://lcni.uoregon.edu/~mark/Space_software/Space_documentation/write_Space_volume.m), the author's Matlab program that writes such a file

## Samples

- [Example volumes for Space](https://web.archive.org/web/20051214231801/http://lcni.uoregon.edu/~mark/Space_software/example_volumes.html): six MRI and CT scans as `.vol` files, also packed as ZIP. The web archive has `MRI_finger_joint.vol` (10.2 MB) and the ZIP files of all six (3 to 16 MB)

## Original software

- [Space, version .94i.1](https://web.archive.org/web/20101106074534/http://lcni.uoregon.edu/~mark/Space_program.html), for Windows: the download link on this page of 2010 works in the web archive (2 MB). The program is free, its source is not public. The page says that this version ran out at the end of 2010 "but still operates normally"

It was not opened for this page.

## Related formats

- [Paul Bourke's volumetric data format](../b/bourke-volumetric.md): another small volume format described on the same site

## Technical specification

Numbers are little-endian.

| Offset | Type | Content |
| --- | --- | --- |
| 0 | 5 bytes | `mdvol` |
| 5 | 1 byte | `1`, the version |
| 6 | uint32 | 10000, length of the header |
| 10 | uint32 x 3 | Size in x, z, y |
| 22 | float32 x 3 | Size of a voxel in x, z, y, in mm; 0 if not known |
| 34 | float32 x 2 | Black and white point for display, 0 to 1 |
| 42 | float32 | Gamma for display |
| 46 | 3 bytes | `g08` grey, `i08` index, `c24` red, green, blue |
| 49 | 4900 bytes | Description of the format itself |
| 4949 | 151 bytes | Title |
| 5100 | 4900 bytes | Description of the volume |
| 10000 | | Voxels |

x changes fastest, then z, then y. All three run in the negative direction.

## Open questions and notes

- The summary at the top of the description names a 16-bit grey type, `g16`, where the table has `i08`.
- A colour table for `i08` is not part of type 1. Later types have one, says the page.
- The code for 16-bit values is not in the specification of type 1. `g16` from the summary fits, but this was not checked in a file.

## Sources

- [.vol file format specifications](https://paulbourke.net/dataformats/vol/)
- [Space Volume Type 1](https://web.archive.org/web/20051214235129/http://lcni.uoregon.edu/~mark/Space_software/Space_documentation/File_format_specification.html)
- [Space: program page](https://web.archive.org/web/20101106074534/http://lcni.uoregon.edu/~mark/Space_program.html), 2010, and [change history](https://web.archive.org/web/20051214233607/http://lcni.uoregon.edu/~mark/Space_software/change_history.html), 2005
- [Example volumes](https://web.archive.org/web/20051214231801/http://lcni.uoregon.edu/~mark/Space_software/example_volumes.html)
