---
id: qoir
name: "QOIR"
also_known_as: []
kinds: ["raster"]
extensions: ["qoir"]
mime_types: []
platforms: []
developers: ["Nigel Tao"]
first_released: "2022"
date_basis: "sourced"
registry_ids:
  just_solve: "QOIR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# QOIR

A fast lossless format for colour pictures, made by Nigel Tao as an experiment. It follows the ideas of [QOI](../q/quite-ok-image-format.md), and can also leave out the lowest bits of the colours to save space.

## How to recognise it

Begins with the text `QOIR`. The next eight bytes are a length. The extension is `.qoir`.

## Versions and variants

There is only one. The length of the first block works as the version number.

## What opens it

| Program | What it does |
|---|---|
| [qoir](https://github.com/nigeltao/qoir) (C) | the owner's own library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [QOIR file format](https://github.com/nigeltao/qoir/blob/main/doc/qoir_file_format.md), Nigel Tao: the specification
- [Announcement](https://nigeltao.github.io/blog/2022/qoir.html), 2022

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [QOI](../q/quite-ok-image-format.md): the format it comes from

## Technical specification

The file is made of blocks. Each has four letters, a length (8 bytes, little-endian) and the data:

| Block | Meaning |
|---|---|
| `QOIR` | width, height, kind of transparency, and how many bits were left out |
| `QPIX` | the pixels, in tiles of 64×64 |
| `CICP`, `ICCP`, `EXIF`, `XMP ` | colour data and notes |
| `QEND` | the end |

Each tile can be decoded by itself.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/QOIR>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QOIR), CC0
- <https://github.com/nigeltao/qoir>
- <https://github.com/nigeltao/qoir/blob/main/doc/qoir_file_format.md>
