---
id: mensi-soisic-soi
name: "MENSI SOISIC scan (SOI)"
also_known_as: ["Mensi Soisic cloud"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["soi"]
mime_types: []
platforms: []
developers: ["MENSI"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification", "original software"]
---

# MENSI SOISIC scan (SOI)

Measured points from the laser scanners of the French company MENSI, such as the SOISIC. Each point has a position and a brightness.

## How to recognise it

It is text. Lines near the top begin with `#NP#` and `#NS#`, and a line with `#CC#` ends the header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [CloudCompare](https://github.com/CloudCompare/CloudCompare/blob/95ba5450344495d02db2b381beba32f9d4791dd1/plugins/core/IO/qAdditionalIO/src/SoiFilter.cpp) (C++) | reads it |

## Documentation

- [CloudCompare: SoiFilter.cpp](https://github.com/CloudCompare/CloudCompare/blob/95ba5450344495d02db2b381beba32f9d4791dd1/plugins/core/IO/qAdditionalIO/src/SoiFilter.cpp): a reader
- [Marmaria, le sanctuaire d'Athéna à Delphes](https://archive.org/details/MARMARIALESANCTUAIREDATHENAADELPHES1997ParJEANFRANSOISBOMMELAER), a book of 1997 in French: tells how the SOISIC scanner and its program 3Dipsos were used

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched. The maker's site had a [download page](https://web.archive.org/web/20000824105134/http://www.mensi.com:80/english/download.html) with a few sample files in other formats, but no program.

## Related formats

- [Leica Cyclone point clouds (PTS, PTX, PTG)](../l/leica-pts-ptx.md): points of another maker's scanners, also as text

## Technical specification

This is what the reader in CloudCompare expects.

| Line | Meaning |
| --- | --- |
| `#NP#` | number of points in the file |
| `#NS#` | number of scans |
| `#CC#` | end of the header |
| `#pt#` | begins a scan, with its number of points |

After `#pt#` comes one line for each point: x, y, z and the brightness as a whole number. The programmer wasn't sure how the brightness should become a shade of grey.

## Open questions and notes

- Lists of file endings give `.neu` to MENSI as well. No source that could be opened describes it.
- 3Dipsos, the program sold with the scanner, was not found.

## Sources

- Date: no source
- [CloudCompare: SoiFilter.cpp](https://github.com/CloudCompare/CloudCompare/blob/95ba5450344495d02db2b381beba32f9d4791dd1/plugins/core/IO/qAdditionalIO/src/SoiFilter.cpp)
- [Marmaria, le sanctuaire d'Athéna à Delphes](https://archive.org/details/MARMARIALESANCTUAIREDATHENAADELPHES1997ParJEANFRANSOISBOMMELAER)
