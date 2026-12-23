---
id: dm4
name: "DM4"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dm4"]
mime_types: []
platforms: []
developers: ["Gatan"]
first_released: "2013?"
date_basis: "sourced"
registry_ids:
  just_solve: "DM4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DM4

DM4 is the newer image file of Gatan's Digital Micrograph, a program for [transmission electron microscopy](https://en.wikipedia.org/wiki/transmission_electron_microscopy). It is [DM3](../d/dm3.md) with 8-byte sizes, so files can be larger than 2 GB, and came with version 2 of the Gatan Microscopy Suite.

## How to recognise it

DM4 files have the extension ".dm4". Their contents start with the version number [big-endian](https://fileformats.archiveteam.org/wiki/endianness), i.e. `00 00 00 04`.

## Versions and variants

Files differ in byte order, given by the number at offset 12: 0 for big-endian (Mac), 1 for little-endian (PC).

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture |
| Gwyddion | decodes the picture |
| [dm4](https://github.com/jamesra/dm4) (Python), James Anderson | reader; not checked further |
| [DM3_Reader](https://imagej.nih.gov/ij/plugins/DM3_Reader.html) (ImageJ plugin) | listed by the ArchiveTeam wiki |
| [Matlab importer by Fred Sigworth](https://www.mathworks.com/matlabcentral/fileexchange/43005-read-dm3-and-dm4-image-files) | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Unofficial description of DM2, DM3 and DM4, archived 2019](https://web.archive.org/web/20190701081137/https://www.ntu.edu.sg/home/cbb/info/dmformat/index.html). Gatan does not publish the format; this was worked out from files

## Samples

None recorded yet.

## Original software

- Gatan Microscopy Suite, commercial

## Related formats

- [DM3](../d/dm3.md): the version before

## Technical specification

As DM3, with two differences: 8-byte integers replace the 4-byte ones in the file's structure, and each entry also has its length in bytes, so unknown ones can be skipped.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DM4>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DM4), CC0
- <https://bio-formats.readthedocs.io/en/stable/formats/gatan-digital-micrograph.html>
- [Unofficial description of DM2, DM3 and DM4, archived 2019](https://web.archive.org/web/20190701081137/https://www.ntu.edu.sg/home/cbb/info/dmformat/index.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Digital Micrograph DM4 format)
