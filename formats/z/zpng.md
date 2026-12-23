---
id: zpng
name: "Zpng"
also_known_as: []
kinds: ["raster"]
extensions: ["zpng"]
mime_types: []
platforms: []
developers: []
first_released: "<=2018"
date_basis: "sourced"
registry_ids:
  just_solve: "Zpng"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# Zpng

Zpng is an experimental raster image file format developed by Christopher A. Taylor. It uses [Zstd](https://fileformats.archiveteam.org/wiki/Zstandard) compression.

## How to recognise it

A Zpng file starts with signature bytes `f8 fb`.

(This is assuming Zpng is intended to be a little-endian format, which seems likely, but hasn't been confirmed.)

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| catid/Zpng | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Zpng GitHub project](https://github.com/catid/Zpng)

## Documentation

None found yet.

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

- Date: <http://fileformats.archiveteam.org/wiki/Zpng>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Zpng), CC0
- <https://github.com/catid/Zpng>
