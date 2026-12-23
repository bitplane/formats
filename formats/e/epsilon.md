---
id: epsilon
name: "EPSILON"
also_known_as: []
kinds: ["raster"]
extensions: ["psi"]
mime_types: []
platforms: []
developers: ["Alexander Simakov"]
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "EPSILON"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# EPSILON

EPSILON is an open source program and format for compressing pictures with wavelets, by Alexander Simakov. A file is made of separate blocks, so that large pictures can be packed on several processors at once.

## How to recognise it

EPSILON blocks, and therefore EPSILON files, will begin with `1=type=`.

## Versions and variants

Versions before 0.3.1 had their own encryption (ArchiveTeam wiki, from the change log). 0.9.2 is a later version.

## What opens it

| Program | What it does |
|---|---|
| EPSILON | original program: converts to and from PPM and PGM only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SourceForge page](https://sourceforge.net/projects/epsilon-project/)
- The manual page `epsilon.1` in the source code

## Samples

None recorded yet.

## Original software

- [EPSILON](https://sourceforge.net/projects/epsilon-project/files/epsilon/), source code; GPL and LGPL; writes the format

## Related formats

None recorded yet.

## Technical specification

Based on SPECK, a method by Asad Islam and William Pearlman. Each block begins with readable text and describes one part of the picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/EPSILON>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EPSILON), CC0
- <https://sourceforge.net/projects/epsilon-project/>
