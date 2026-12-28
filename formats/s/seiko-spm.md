---
id: seiko-spm
name: "Seiko SPM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["xqd", "xqf"]
mime_types: []
platforms: []
developers: ["Seiko Instruments"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Seiko SPM

A measurement format from scanning probe microscopes by Seiko Instruments. A file holds a map of heights or similar values.

## How to recognise it

No signature was found in the sources read. Gwyddion lists the extensions `.xqb`, `.xqd`, `.xqt`, `.xqp`, `.xqj` and `.xqi`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads; no writing |
| Bio-Formats | reads the pixels, the comment and the scale |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: `SeikoReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/SeikoReader.java)
- [Gwyddion: supported file formats](http://gwyddion.net/documentation/user-guide-en/file-formats.html)

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing for Seiko's microscopes, and the maker's site siint.co.jp could not be opened.

## Related formats

None known.

## Technical specification

Low byte first. The header has 2944 bytes. It holds a comment at 40, the pixel sizes at 156 and 164, and the width and height at 1402 and 1404. One picture of 16-bit whole numbers follows.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion: supported file formats](http://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Bio-Formats: `SeikoReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/SeikoReader.java)
