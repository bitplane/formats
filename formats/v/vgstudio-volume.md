---
id: vgstudio-volume
name: "VGStudio volume and project"
also_known_as: ["VGI", "VGL"]
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["vgi", "vol", "vgl"]
mime_types: []
platforms: ["Windows"]
developers: ["Volume Graphics"]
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
needs: ["date", "samples", "specification", "MIME type", "original software"]
---

# VGStudio volume and project

Files of VGStudio, a program for looking at CT scans in three dimensions. The scan is a bare block of numbers (`.vol`), with a small text file beside it that says how to read it (`.vgi`). The project (`.vgl`) keeps the work done on the scan.

## How to recognise it

No first bytes recorded. Go by the ending.

## Versions and variants

- `.vgi`: text; size and kind of the numbers
- `.vol`: the numbers alone, with no header
- `.vgl`: project; no description found

## What opens it

| Program | What it does |
|---|---|
| [qim3d](https://github.com/qim-center/qim3d/blob/6bebbc454d45f562ebd219231e6bccadf95a6c1c/qim3d/io/_loading.py) | Python; reads `.vgi` with `.vol` |
| [GEVolImport](https://github.com/SlicerMorph/SlicerMorph/blob/30d10099a29719717a9700b02b7b0d0826e1fa58/GEVolImport/GEVolImport.py) | module for 3D Slicer; reads `.vol` with the scanner's own `.pcr`, and looks in `.vgi` for the size of a dot |
| myVGL | the maker's free viewer, for `.vgl`, `.mvgl` and `.vgarchive`; only on request |

## Documentation

- [myVGL](https://volumegraphics.hexagon.com/en/products/myvgl.html): the maker's page on the viewer
- [Load .raw microCT data with .vgi metadata](https://discourse.slicer.org/t/load-raw-microct-data-with-vgi-metadata/37732): talk among users of 3D Slicer

## Samples

None recorded yet.

## Original software

The program itself is sold by the maker and was not found as a download. The maker has a free viewer:

- [myVGL](https://volumegraphics.hexagon.com/en/products/myvgl.html): the maker's page; the link for the download has to be asked for

The titles of archive.org were searched for "VGStudio", which has none.

## Related formats

None known.

## Technical specification

From the reader in qim3d. A `.vgi` file has headings in braces, below them headings in square brackets, and lines of the form `name = value`. Under `{volume1}`, `[file1]` stand:

- `Name`: the `.vol` file
- `Size`: three numbers
- `Datatype`: such as `float` or `unsigned integer`; qim3d reads the second as 16 bits

The first number of the `.vol` file stands at offset 0.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [myVGL](https://volumegraphics.hexagon.com/en/products/myvgl.html)
- [Load .raw microCT data with .vgi metadata](https://discourse.slicer.org/t/load-raw-microct-data-with-vgi-metadata/37732)
