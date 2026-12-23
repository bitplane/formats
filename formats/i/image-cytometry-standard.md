---
id: image-cytometry-standard
name: "Image Cytometry Standard"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ics", "ids"]
mime_types: []
platforms: []
developers: []
first_released: ">=1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Image Cytometry Standard"
  pronom: ["fmt/577", "fmt/578"]
  wikidata: ["Q17029350"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Image Cytometry Standard

Image Cytometry Standard (ICS) is a multidimensional image file format used in microscopy.

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Image Cytometry Standard | 1 | [fmt/577](https://pronom.nationalarchives.gov.uk/fmt/577) |
| Image Cytometry Standard | 2 | [fmt/578](https://pronom.nationalarchives.gov.uk/fmt/578) |

| Version | Files | Source |
|---|---|---|
| 1.0 | `.ics` with a text description and `.ids` with the pixels | Bio-Formats |
| 2.0 | one `.ics` file with both | Bio-Formats |

## What opens it

| Program | What it does |
|---|---|
| [libics](http://libics.sourceforge.net/) | the reference library |
| Bio-Formats | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Image_Cytometry_Standard)
- [Original proposal for ICS](http://onlinelibrary.wiley.com/doi/10.1002/cyto.990110502/abstract)

- [Bio-Formats: ICS](https://bio-formats.readthedocs.io/en/stable/formats/ics.html)

## Samples

- [libics](http://libics.sourceforge.net/) → test/*
- <http://loci.wisc.edu/software/sample-data> → [qdna1.zip](http://www.loci.wisc.edu/files/software/data/qdna1.zip)

## Original software

- [libics](http://libics.sourceforge.net/), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

The description is plain text and begins with `ics_version` (TrID). It gives the sizes, the kind of numbers and the packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Image_Cytometry_Standard>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Image_Cytometry_Standard), CC0
- [Bio-Formats: ICS](https://bio-formats.readthedocs.io/en/stable/formats/ics.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Image Cytometry Standard)
