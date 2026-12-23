---
id: dm3
name: "DM3"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dm3"]
mime_types: []
platforms: []
developers: ["Gatan"]
first_released: "<=1999"
date_basis: "sourced"
registry_ids:
  just_solve: "DM3"
  pronom: ["fmt/1131"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DM3

DM3 is the image file of Gatan's Digital Micrograph, a program for [transmission electron microscopy](https://en.wikipedia.org/wiki/transmission_electron_microscopy). It holds one or more images with a large amount of data about how they were made. It came after [DM2](../g/gatan-digital-micrograph-2.md) and before [DM4](../d/dm4.md).

## How to recognise it

DM3 files have the extension ".dm3", the type code "GTGI", and the creator code "GCCD". Their contents start with the version number [big-endian](https://fileformats.archiveteam.org/wiki/endianness), i.e. `00 00 00 03`.

## Versions and variants

Files differ in byte order: 0 at offset 8 means the values are big-endian (Mac), 1 means little-endian (PC). The header and tags are always big-endian.

PRONOM: [fmt/1131](https://pronom.nationalarchives.gov.uk/fmt/1131).

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: DM3 and DM4 |
| Gwyddion | decodes the picture: DM3 and DM4 |
| [EMAN2](https://blake.bcm.edu/emanwiki/EMAN2), [BSOFT](https://lsbr.niams.nih.gov/bsoft/) | listed by the ArchiveTeam wiki |
| [DM3_Reader](https://imagej.nih.gov/ij/plugins/DM3_Reader.html) (ImageJ plugin) | listed by the ArchiveTeam wiki |
| [Matlab importer by Robert McLeod](https://www.mathworks.com/matlabcentral/fileexchange/29351-dm3-import-for-gatan-digital-micrograph), [by Fred Sigworth](https://www.mathworks.com/matlabcentral/fileexchange/43005-read-dm3-and-dm4-image-files) | listed by the ArchiveTeam wiki; the second also reads DM4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Unofficial description of DM2, DM3 and DM4, archived 2019](https://web.archive.org/web/20190701081137/https://www.ntu.edu.sg/home/cbb/info/dmformat/index.html). Gatan does not publish the format; this was worked out from files. The original page is gone
- [Converting dm3 Files into Other Formats](http://iubemcenter.indiana.edu/conversionFromDm3.html) (not opened)

## Samples

None recorded yet.

## Original software

- Digital Micrograph, now part of the Gatan Microscopy Suite; commercial

## Related formats

- [Gatan Digital Micrograph 2](../g/gatan-digital-micrograph-2.md): older version, with a different layout
- [DM4](../d/dm4.md): the same with larger numbers

## Technical specification

A tree of named tags. A 12-byte header has the version (3), the size and the byte order. Each entry starts with `14` (a branch) or `15` (a value), in hexadecimal, then a name and, for values, `%%%%`, a list of type codes and the data. The images are under `ImageList`; there can be more than one, and one can be a small preview. An image's size is stored after its pixels. Eight zero bytes end the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DM3>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DM3), CC0
- [Unofficial description of DM2, DM3 and DM4, archived 2019](https://web.archive.org/web/20190701081137/https://www.ntu.edu.sg/home/cbb/info/dmformat/index.html)
- [Bio-Formats: `GatanReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/GatanReader.java)
- [Gwyddion: file formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Digital Micrograph DM3 format)
