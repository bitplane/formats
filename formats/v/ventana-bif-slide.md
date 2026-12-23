---
id: ventana-bif-slide
name: "Ventana BIF slide"
also_known_as: ["BIF"]
kinds: ["scientific or geospatial"]
extensions: ["bif"]
mime_types: []
platforms: []
developers: ["Ventana"]
first_released: "~2011"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions"]
---

# Ventana BIF slide

Scans of whole microscope slides from scanners by Ventana, kept in one file.

## How to recognise it

The file is a BigTIFF. An XMP tag (700) holds XML with an element called `iScan`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| OpenSlide | reads `.bif` and `.tif`; since version 3.4.0 (January 2014) |
| Bio-Formats | reads `.bif`; since version 6.2.0 (July 2019); does not write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenSlide: Ventana format](https://openslide.org/formats/ventana/)
- [Bio-Formats: Ventana BIF](https://bio-formats.readthedocs.io/en/stable/formats/ventana-bif.html)

## Samples

- <https://openslide.cs.cmu.edu/download/openslide-testdata/Ventana/> (OpenSlide's test slides; the server did not answer in December 2026)
- <https://downloads.openmicroscopy.org/images/Ventana/> (Bio-Formats' test files; not checked)

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the file format it is built on

## Technical specification

- The slide is a pyramid of the same picture at several sizes, each cut into tiles.
- Neighbouring tiles overlap. The XML gives the overlap for each pair of tiles, with a measure of how sure the scanner was, and the reader has to move the tiles to fit.
- A picture of the slide's label and a small overview are in further TIFF directories.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [OpenSlide: Ventana format](https://openslide.org/formats/ventana/)
- [OpenSlide: list of changes](https://github.com/openslide/openslide/blob/main/CHANGELOG.md)
- [Bio-Formats: `VentanaReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/VentanaReader.java)
- [Bio-Formats: version history](https://bio-formats.readthedocs.io/en/stable/about/whats-new.html)
