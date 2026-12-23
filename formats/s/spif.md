---
id: spif
name: "SPIF"
also_known_as: []
kinds: ["raster"]
extensions: ["spif"]
mime_types: []
platforms: []
developers: []
first_released: "<=2012"
date_basis: "sourced"
registry_ids:
  just_solve: "SPIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# SPIF

SPIF (Streaming Progressive Image Format; not to be confused with [SPIFF](../s/spiff.md)) is an experimental multi-resolution image file format, along with a [JavaScript](https://fileformats.archiveteam.org/wiki/JavaScript) library that helps to make efficient use of it on the web.

A SPIF file appears to be essentially a "container" or "archive" file, containing multiple independent [JPEG](../j/jpeg.md) files.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| any JPEG reader after splitting | unpacks the pictures inside: "multiple independent JPEG files" |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

### More links

- [SPIF website](http://fhtr.org/multires/spif/spif.html)
- [Source code at GitHub](https://github.com/kig/multires)

## Samples

- <https://github.com/kig/multires/blob/master/spif/test.spif>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SPIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SPIF), CC0
