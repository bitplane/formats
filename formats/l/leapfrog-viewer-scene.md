---
id: leapfrog-viewer-scene
name: "Leapfrog Viewer scene (LFVIEW)"
also_known_as: []
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["lfview"]
mime_types: []
platforms: []
developers: ["ARANZ Geo", "Seequent"]
first_released: "<=2011"
date_basis: "sourced limit: [FORMATS.md of pylfread](https://github.com/RichardScottOZ/pylfread/blob/a8e90e9cf27d73d3e06a8582e5b8033731808f8a/FORMATS.md), which gives 13 July 2011 for a file made with Leapfrog Hydro 1.4.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "platform"]
---

# Leapfrog Viewer scene (LFVIEW)

A scene of a geological model, saved from the Leapfrog programs to be looked at in Leapfrog Viewer. It holds the meshes, their colours and the saved views.

## How to recognise it

The file starts with the bytes `81 82 83 84` and then text such as `LFView-21.0`. At byte 20 come `0D 0A 1A`.

## Versions and variants

The versions 3.0, 11.0, 14.0, 18.0 and 21.0 are known, from files of 2011 to 2023. All have the same three parts.

- 3.0 stores positions as they are and does not say in the XML that the data are compressed.
- 11.0 stores positions relative to a centre.
- 14.0 adds lists of text, pictures and a colour for each point.

## What opens it

| Program | What it does |
|---|---|
| [pylfread](https://github.com/RichardScottOZ/pylfread/blob/a8e90e9cf27d73d3e06a8582e5b8033731808f8a/README.md) | open Python tool (MIT licence); reads the scene and converts it to PyVista, VTK and GeoH5 |
| Leapfrog Viewer | the maker's own viewer |

## Documentation

- [FORMATS.md of pylfread](https://github.com/RichardScottOZ/pylfread/blob/a8e90e9cf27d73d3e06a8582e5b8033731808f8a/FORMATS.md): layout of the file, worked out from files
- [Leapfrog Viewer tutorial](https://www.highlands.ca/sites/31/files/2025-02/Leapfrog%20Viewer%20Tutorial.pdf): how a town shows its model with the viewer
- [TrID list](https://mark0.net/soft-trid-deflist-l.html): first bytes, from 3 files

## Samples

[3D geological model of Steptoe Valley, Nevada](https://gdr.openei.org/submissions/1568): the ZIP file named "Leapfrog Viewer Files" has two scenes.

## Original software

- [Leapfrog Viewer](https://www.seequent.com/products-solutions/leapfrog-viewer/), Seequent: the free viewer

It was not opened for this page.

## Related formats

None known.

## Technical specification

From pylfread. All numbers are big-endian.

| Position | Size | Meaning |
|---|---|---|
| 0 | 4 | `81 82 83 84` |
| 4 | 20 | version as text, padded with spaces, then `0D 0A 1A 0A` |
| 24 | 8 | 0 in the files seen |
| 32 | 8 | start of the data, usually 256 |
| 40 | 8 | length of the data |
| 48 | 8 | start of the XML |
| 56 | 8 | length of the XML, which reaches to the end of the file |
| 64 | 192 | text `successful`, padded with zeros |

The data are blocks packed with zlib, and PNG pictures. The XML at the end lists every block with its place and length, and describes the scene with its camera, legend and shapes.

## Open questions and notes

- The same tool describes other Leapfrog files, among them `.aproj` projects and the older, encrypted scenes `.lfsc`.

## Sources

- [FORMATS.md of pylfread](https://github.com/RichardScottOZ/pylfread/blob/a8e90e9cf27d73d3e06a8582e5b8033731808f8a/FORMATS.md)
- [Leapfrog Viewer tutorial](https://www.highlands.ca/sites/31/files/2025-02/Leapfrog%20Viewer%20Tutorial.pdf)
- [TrID list](https://mark0.net/soft-trid-deflist-l.html)
