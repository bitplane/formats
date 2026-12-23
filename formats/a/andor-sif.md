---
id: andor-sif
name: "Andor SIF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sif"]
mime_types: []
platforms: []
developers: ["Andor Technology"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Andor SIF

Pictures and measurements from the scientific cameras of Andor Technology.

## How to recognise it

The file starts with the text `Andor Technology`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java, GPL) | reads the pixels, rated "good" by its developers; no writing |
| Gwyddion | partial: importer marked unfinished |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Andor SIF](https://bio-formats.readthedocs.io/en/stable/formats/andor-sif.html). Its developers have a specification from the maker, which is not linked
- [Bio-Formats: `SIFReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/SIFReader.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats' source. The file starts with lines of text that hold the settings of the camera. A line that begins `Pixel number` gives the numbers of channels, columns, rows, slices and time points. The next line gives the used area of the sensor and how pixels were grouped. One line per picture with its time follows. The pixels come after that as 32-bit decimal numbers, little-endian, and the file ends with a short closing part.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: Andor SIF](https://bio-formats.readthedocs.io/en/stable/formats/andor-sif.html)
- [Bio-Formats: `SIFReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/SIFReader.java)
- [Gwyddion: file formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `ANDOR SIF`, from 4 files
