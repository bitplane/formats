---
id: qoir
name: "QOIR"
also_known_as: []
kinds: ["raster"]
extensions: ["qoir"]
mime_types: []
platforms: []
developers: []
first_released: "2022"
date_basis: "sourced"
registry_ids:
  just_solve: "QOIR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "samples"]
---

# QOIR

QOIR is a compressed raster image file format developed by Nigel Tao. It is an experimental format, inspired by [QOI](../q/quite-ok-image-format.md).

## How to recognise it

Files start with ASCII "`QOIR`".

Following that is an 8-byte field for the header size. It's probably safe to assume the 6 bytes starting at offset 6 are all `0x00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| nigeltao/qoir | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [QOIR GitHub project](https://github.com/nigeltao/qoir)

## Documentation

- [QOIR File Format](https://github.com/nigeltao/qoir/blob/main/doc/qoir_file_format.md)

### More links

- [Announcement](https://nigeltao.github.io/blog/2022/qoir.html)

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

- Date: <http://fileformats.archiveteam.org/wiki/QOIR>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QOIR), CC0
- <https://github.com/nigeltao/qoir>
