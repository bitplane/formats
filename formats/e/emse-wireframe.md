---
id: emse-wireframe
name: "EMSE wireframe"
also_known_as: ["WFR"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["wfr"]
mime_types: []
platforms: []
developers: ["Source Signal Imaging"]
first_released: "<=2001"
date_basis: "sourced limit: a reader for MATLAB of 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "original software"]
---

# EMSE wireframe

Surfaces of the head and the brain as triangle meshes, from EMSE, a program for the study of brain waves.

## How to recognise it

Plain text. The first values are the version, the file type and the minor revision. The file type is 8000 or 4000.

## Versions and variants

| Minor revision | Difference |
|---|---|
| 1, 2 | long records with memory addresses, which vertices, faces and edges use to refer to each other |
| 3 | short lines that begin with `v` or `t`. No edges |
| 4 | as 1 and 2, but shorter records and numbers that count from 0 |

## What opens it

| Program | What it does |
|---|---|
| Bioelectromagnetism toolbox (MATLAB, open source) | reads it with `emse_read_wfr` |
| 3D Object Converter (Windows, closed) | reads revision 3, by its list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [emse_read_wfr](https://eeg.sourceforge.net/doc_m2html/bioelectromagnetism/emse_read_wfr.html), with its source
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title. The old address of the maker, sourcesignal.com, no longer exists, and the pages about EMSE at NITRC refuse automated readers.

## Related formats

None known.

## Technical specification

After the first values comes the kind of surface:

| Code | Surface |
|---|---|
| 40 | scalp |
| 80 | outer skull |
| 100 | inner skull |
| 200 | cortex |

The codes are hexadecimal; as decimal numbers they are 64, 128, 256 and 512. In revision 3 a vertex is `v x y z` and a triangle is `t a b c`, with vertices counted from 0. The older revisions give the numbers of vertices, faces and edges first. A vertex then has 13 values, a face 18 and an edge 4; in revision 4 they have 11, 16 and 2. Lengths are in metres.

## Open questions and notes

None recorded yet.

## Sources

- Date: [emse_read_wfr](https://eeg.sourceforge.net/doc_m2html/bioelectromagnetism/emse_read_wfr.html), whose history gives 2001 and names older code of 1998
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [Article of 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3858817) that names the maker of EMSE
