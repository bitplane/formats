---
id: bitplane-imaris-ims
name: "Bitplane Imaris IMS"
also_known_as: ["Imaris", "IMS"]
kinds: ["scientific or geospatial"]
extensions: ["ims"]
mime_types: []
platforms: ["Windows", "IRIX"]
developers: ["Bitplane", "Oxford Instruments"]
first_released: "~1993"
date_basis: "estimate, with a sourced limit of >=1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Bitplane Imaris IMS

Three-dimensional microscope pictures from Imaris, a program for looking at cells and tissue. The name covers three different formats.

## How to recognise it

The current kind is an HDF5 file and starts `89 48 44 46 0D 0A 1A 0A`; its main folder has the attribute `ImarisDataSet`. The kind from version 3 is a TIFF file with the text `ImarisDataSet` at offset 8. The extension is `.ims`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 2.7 | by 1997 | A simple binary file | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/bitplane-imaris.html) |
| 3.0 | by 2005 | Based on TIFF | as above |
| 5.5 | by 2006 | Based on HDF5; the one described below | [Oxford Instruments](https://imaris.oxinst.com/support/imaris-file-format) |

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: pixels rated very good by its authors |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Imaris File Format Description](https://imaris.oxinst.com/support/imaris-file-format), by Oxford Instruments; covers version 5.5
- [Bio-Formats: Bitplane Imaris](https://bio-formats.readthedocs.io/en/stable/formats/bitplane-imaris.html)

## Samples

None recorded yet.

## Original software

- Imaris by Oxford Instruments, formerly Bitplane: closed; its maker also offers a free viewer and a free converter that writes the format

## Related formats

- [HDF5](../h/hdf5.md) and [TIFF](../t/tiff.md): the containers
- [BigDataViewer](../b/bigdataviewer-xml-hdf5.md): stores pictures in a similar way

## Technical specification

From the maker's description of version 5.5. There are three groups. `DataSet` holds the pictures, ordered by level of detail, point in time and channel. `DataSetInfo` holds the details, such as the size of a pixel. `Thumbnail` holds a small preview. Each picture is a block of pixels in three dimensions with 8, 16 or 32 bits, whole or decimal numbers, plain or packed with gzip. A count of the brightness values (histogram) is kept with each.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Bitplane](https://en.wikipedia.org/wiki/Imaris) (the program Imaris came out in 1993); the oldest document Bio-Formats has is from 1997 at the latest
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [Imaris File Format Description](https://imaris.oxinst.com/support/imaris-file-format)
- [Bio-Formats: Bitplane Imaris](https://bio-formats.readthedocs.io/en/stable/formats/bitplane-imaris.html)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Imaris IMS`
