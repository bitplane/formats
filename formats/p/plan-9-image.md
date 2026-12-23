---
id: plan-9-image
name: "Plan 9 Image"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "1980s?"
date_basis: "sourced"
registry_ids:
  just_solve: "Plan 9 Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "samples"]
---

# Plan 9 Image

The Plan 9 image format is used in the Plan 9 from Bell Labs operating system. It does appear to have been used in Bell Labs before Plan 9's creation, but no name was given to it.

A Plan 9 image file can be either compressed or uncompressed. The uncompressed format starts with 5 groups of 12 bytes indicating image information in plaintext. The compressed format starts with the string `compressed\n`, then 7 groups of 12 bytes indicating image information in plaintext. The remainder of the image format is the pixel data itself, formatted as determined by the previous info, either uncompressed, or compressed using LZ77, respectively.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| plan9port topng and page | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- <http://p9f.org/magic/man2html/6/image>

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

- Date: <http://fileformats.archiveteam.org/wiki/Plan_9_Image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Plan_9_Image), CC0
- <https://9fans.github.io/plan9port/man/man1/jpg.html>
