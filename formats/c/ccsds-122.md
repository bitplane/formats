---
id: ccsds-122
name: "CCSDS 122 image compression"
also_known_as: ["CCSDS 122.0"]
kinds: ["scientific or geospatial"]
extensions: ["ccsds"]
mime_types: []
platforms: []
developers: ["CCSDS"]
first_released: "2005"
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

# CCSDS 122 image compression

A way to pack pictures on board of spacecraft, set by a committee of space agencies. It is for ordinary pictures with one band; [CCSDS 123](../c/ccsds-123.md) is for pictures with many colour bands.

## How to recognise it

Not found.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 122.0-B-1 | November 2005 | Pictures with one band, with or without loss | [Wikipedia](https://en.wikipedia.org/wiki/CCSDS_122.0-B-1) |
| 122.0-B-2 | September 2017 | not looked up | [survey article, 2021](https://ddd.uab.cat/pub/artpub/2021/299983/ccsds_magazine_123x0b2.pdf) |

## What opens it

| Program | What it does |
|---|---|
| [LeoDOS](https://github.com/leodos-project/LeoDOS) (Rust, Apache licence) | packs and unpacks 122.0-B-2, only without loss, and only sizes that can be divided by 8 |

## Documentation

- [Wikipedia: CCSDS 122.0-B-1](https://en.wikipedia.org/wiki/CCSDS_122.0-B-1)
- [LeoDOS, module `ccsds122`](https://leodos-project.github.io/LeoDOS/rustdoc/leodos_protocols/application/compression/ccsds122/index.html): what the reader supports
- [The New CCSDS Image Compression Recommendation](https://archive.org/details/nasa_techdoc_20050156924), 2005: paper from NASA's report server; not opened

### More links

- <https://public.ccsds.org/Pubs/122x0b2e1.pdf> (the site refuses automated readers; not checked)

## Samples

None recorded yet.

## Original software

There is no single original program: this is a standard for the electronics on board of spacecraft.

- [Implementation in C by the University of Nebraska–Lincoln](https://hyperspectral.unl.edu/) (not checked: the site did not answer). A search engine lists it as a program for 122.0-B-1 with its source

## Related formats

- [JPEG 2000](../j/jpeg-2000-codestream.md): a similar method
- [CCSDS 123](../c/ccsds-123.md): the method for many bands

## Technical specification

From Wikipedia. The picture goes through wavelets, a way to split it into coarse and fine detail, three times. The result is stored bit by bit, the most important bits first. A version with whole numbers loses nothing; one with decimal numbers packs more. A single wrong bit can spoil the rest of a part, which matters for signals from far away.

## Open questions and notes

- The site of the standards, ccsds.org, refuses automated readers, so the documents were not read.

## Sources

- Date: <https://en.wikipedia.org/wiki/CCSDS_122.0-B-1>
- [Wikipedia: CCSDS 122.0-B-1](https://en.wikipedia.org/wiki/CCSDS_122.0-B-1)
- [LeoDOS, module `ccsds122`](https://leodos-project.github.io/LeoDOS/rustdoc/leodos_protocols/application/compression/ccsds122/index.html)
