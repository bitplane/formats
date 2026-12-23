---
id: dm4
name: "DM4"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dm4"]
mime_types: []
platforms: []
developers: []
first_released: "2013?"
date_basis: "sourced"
registry_ids:
  just_solve: "DM4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# DM4

DM4 is an image format used by Digital Micrograph, a program used in [transmission electron microscopy](https://en.wikipedia.org/wiki/transmission_electron_microscopy), often in order to interface with the hardware made by the company that releases it ([Gatan](https://www.gatan.com/)). It contains a large amount of metadata in addition to the image itself. It succeeded [DM3](../d/dm3.md). It seems that it has only minor differences from DM3, possibily only limited to use of 64-bit integers as opposed to 32-bit ones and a size count for each tag (section).

## How to recognise it

DM4 files have the extension ".dm4". Their contents start with the version number [big-endian](https://fileformats.archiveteam.org/wiki/endianness), i.e. `00 00 00 04`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Digital Micrograph (made part of "Gatan Microscopy Suite") itself
- [Bio-Formats](https://www.openmicroscopy.org/bio-formats/)
- The [DM3_Reader plugin](https://imagej.nih.gov/ij/plugins/DM3_Reader.html) for [ImageJ](https://imagej.nih.gov/ij/index.html)
- [Fred Sigworth's importer](https://www.mathworks.com/matlabcentral/fileexchange/43005-read-dm3-and-dm4-image-files) for [Matlab](https://fileformats.archiveteam.org/wiki/Matlab)
- [DM4Reader by James Anderson](https://github.com/jamesra/dm4reader), written in [Python](https://fileformats.archiveteam.org/wiki/Python)

## Documentation

### More links

- [Unofficial format documentation](https://www.ntu.edu.sg/home/cbb/info/dmformat/index.html#dm4)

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

- Date: <http://fileformats.archiveteam.org/wiki/DM4>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DM4), CC0
- <https://bio-formats.readthedocs.io/en/stable/formats/gatan-digital-micrograph.html>
