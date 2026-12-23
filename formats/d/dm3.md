---
id: dm3
name: "DM3"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dm3"]
mime_types: []
platforms: []
developers: []
first_released: "<=1999"
date_basis: "sourced"
registry_ids:
  just_solve: "DM3"
  pronom: ["fmt/1131"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# DM3

DM3 is an image format used by Digital Micrograph, a program used in [transmission electron microscopy](https://en.wikipedia.org/wiki/transmission_electron_microscopy), often in order to interface with the hardware made by the company that releases it ([Gatan](https://www.gatan.com/)). It contains a large amount of metadata in addition to the image itself. It succeeded [DM2](../g/gatan-digital-micrograph-2.md) and was succeeded by [DM4](../d/dm4.md).

## How to recognise it

DM3 files have the extension ".dm3", the type code "GTGI", and the creator code "GCCD" (source: <http://www.er-c.org/cbb/info/dmformat/#dm3)>. Their contents start with the version number [big-endian](https://fileformats.archiveteam.org/wiki/endianness), i.e. `00 00 00 03`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Gatan Digital Micrograph File Format (DM3) | 3 | [fmt/1131](https://pronom.nationalarchives.gov.uk/fmt/1131) |

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | decodes the picture: DM3 and DM4 |
| Bio-Formats | decodes the picture: its source reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Digital Micrograph (later incorporated into "Gatan Microscopy Suite") itself
- [Bio-Formats](https://www.openmicroscopy.org/bio-formats/)
- [EMAN](https://blake.bcm.edu/emanwiki/EMAN2)
- [BSOFT](https://lsbr.niams.nih.gov/bsoft/)
- The [DM3_Reader plugin](https://imagej.nih.gov/ij/plugins/DM3_Reader.html) for [ImageJ](https://imagej.nih.gov/ij/index.html)
- [Robert McLeod's importer](https://www.mathworks.com/matlabcentral/fileexchange/29351-dm3-import-for-gatan-digital-micrograph) for [Matlab](https://fileformats.archiveteam.org/wiki/Matlab)
- [Fred Sigworth's importer](https://www.mathworks.com/matlabcentral/fileexchange/43005-read-dm3-and-dm4-image-files) for [Matlab](https://fileformats.archiveteam.org/wiki/Matlab)

## Documentation

### More links

- [Converting dm3 Files into Other Formats](http://iubemcenter.indiana.edu/conversionFromDm3.html)
- [Unofficial format documentation](http://www.er-c.org/cbb/info/dmformat/#dm3)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DM3>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DM3), CC0
- `sources/p3/gwy/formats.html` (survey file; public link needed)
- `sources/p3/bf/GatanReader.java` (survey file; public link needed) (github.com/ome/bioformats)
