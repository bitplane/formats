---
id: ccsds-123
name: "CCSDS 123 image compression"
also_known_as: ["CCSDS 123.0"]
kinds: ["scientific or geospatial"]
extensions: ["ccsds"]
mime_types: []
platforms: []
developers: ["CCSDS"]
first_released: "2012"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# CCSDS 123 image compression

A way to pack pictures with many colour bands on board of spacecraft, set by a committee of space agencies. Instruments that look at the Earth in dozens or hundreds of colours make such pictures.

## How to recognise it

Not found.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 123.0-B-1 | May 2012 | Without loss; up to 16 bits per value | [article, 2021](https://ddd.uab.cat/pub/artpub/2021/299983/ccsds_magazine_123x0b2.pdf) |
| 123.0-B-2 | February 2019 | Can also lose a little, within a set limit; up to 32 bits per value | as above |

## What opens it

| Program | What it does |
|---|---|
| [Emporda](https://github.com/gici-uab/emporda) (open source, Java) | packs and unpacks 123.0-B-1 only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [A comprehensive overview of CCSDS 123.0-B-2](https://ddd.uab.cat/pub/artpub/2021/299983/ccsds_magazine_123x0b2.pdf) (PDF, 2021)
- [The new CCSDS standard](https://ntrs.nasa.gov/citations/20180006784) (NASA, 2018), on version 2

## Samples

None found yet.

## Original software

- [Emporda](https://github.com/gici-uab/emporda), open source, in Java, packs and unpacks files of the first version of the standard

In December 2026 archive.org was searched for the name of the standard too, without a result.

## Related formats

- [CCSDS 122](../c/ccsds-122.md): the method for ordinary pictures

## Technical specification

From the [article of 2021](https://ddd.uab.cat/pub/artpub/2021/299983/ccsds_magazine_123x0b2.pdf). Each value is guessed from values that came before it, in the same band and in earlier bands. Only the difference is stored, as a code that is short for small numbers. In version 2 the differences can be rounded first, which gives smaller files with a known largest error.

## Open questions and notes

- The site of the standards, ccsds.org, refuses automated readers, so the documents were not read.

## Sources

- Date: [article, 2021](https://ddd.uab.cat/pub/artpub/2021/299983/ccsds_magazine_123x0b2.pdf)
- <https://github.com/gici-uab/emporda>
