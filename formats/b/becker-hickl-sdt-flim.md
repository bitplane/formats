---
id: becker-hickl-sdt-flim
name: "Becker & Hickl SDT FLIM"
also_known_as: ["SDT", "SPCImage"]
kinds: ["scientific or geospatial"]
extensions: ["sdt"]
mime_types: []
platforms: ["Windows"]
developers: ["Becker & Hickl"]
first_released: "~2000"
date_basis: "estimate, with a sourced limit of <=2006"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "specification"]
---

# Becker & Hickl SDT FLIM

Measurements from microscopes with detectors by Becker & Hickl. For each pixel the file holds how the light fades over a very short time after a laser pulse (fluorescence lifetime imaging, FLIM).

## How to recognise it

Not found. The extension is `.sdt`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: its source reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Becker & Hickl SPCImage](https://bio-formats.readthedocs.io/en/stable/formats/becker-hickl-spcimage.html)
- [Bio-Formats: `SDTReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/SDTReader.java)

## Samples

None recorded yet.

## Original software

- [SPCM](https://www.becker-hickl.com/products/spcm-data-acquisition-software/), the program of the maker that records the data, for Windows. The download asks for a registration
- [SPCImage NG 9.1](https://www.becker-hickl.com/products/spcimage/), the program of the maker that evaluates them, for Windows

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The Bio-Formats page mentions two specifications by the maker, from June 2006 and April 2008, which may not be passed on.

## Sources

- Date: [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/becker-hickl-spcimage.html) (it lists a specification from June 2006)
- [Bio-Formats: Becker & Hickl SPCImage](https://bio-formats.readthedocs.io/en/stable/formats/becker-hickl-spcimage.html)
