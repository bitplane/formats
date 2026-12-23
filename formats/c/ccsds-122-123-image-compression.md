---
id: ccsds-122-123-image-compression
name: "CCSDS 122 / 123 image compression"
also_known_as: ["CCSDS 122.0", "CCSDS 123.0"]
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
needs: ["samples", "original software"]
---

# CCSDS 122 / 123 image compression

Two ways to pack pictures on board of spacecraft, set by a committee of space agencies. The first, 122.0, is for ordinary pictures; the second, 123.0, is for pictures with many colour bands.

## How to recognise it

Not found.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 122.0-B-1 | November 2005 | Pictures with one band, with or without loss | [Wikipedia](https://en.wikipedia.org/wiki/CCSDS_122.0-B-1) |
| 123.0-B-1 | not found | Many bands, without loss | [Emporda](https://github.com/gici-uab/emporda) |

## What opens it

| Program | What it does |
|---|---|
| Emporda (open source, Java) | separate converter: CCSDS 123.0-B-1 only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: CCSDS 122.0-B-1](https://en.wikipedia.org/wiki/CCSDS_122.0-B-1)

### More links

- <https://public.ccsds.org/Pubs/122x0b2e1.pdf> (the site refuses automated readers; not checked)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG 2000](../j/jpeg-2000-codestream.md): a similar method

## Technical specification

From Wikipedia, for 122.0. The picture goes through wavelets, a way to split it into coarse and fine detail, three times. The result is stored bit by bit, the most important bits first. A version with whole numbers loses nothing; one with decimal numbers packs more. A single wrong bit can spoil the rest of a part, which matters for signals from far away.

## Open questions and notes

- These are two methods on one page. The site of the standards, ccsds.org, refuses automated readers, so the documents were not read.

## Sources

- Date: <https://en.wikipedia.org/wiki/CCSDS_122.0-B-1>
- <https://github.com/gici-uab/emporda>
- [Wikipedia: CCSDS 122.0-B-1](https://en.wikipedia.org/wiki/CCSDS_122.0-B-1)
