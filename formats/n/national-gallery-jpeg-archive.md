---
id: national-gallery-jpeg-archive
name: "JPEG archive of The National Gallery catalogue"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation", "second reader"]
---

# JPEG archive of The National Gallery catalogue

A file with a row of JPEG pictures from the CD-ROM The National Gallery: Complete Illustrated Catalogue. The files have names that begin with `comb` and no ending.

## How to recognise it

The file begins with the bytes 01 00. The letters `jpeg` are at 0x1A, and `JFIF` at 0x72.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | takes the JPEG pictures out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), files `src/input/archives/jpegseq.rs` and `src/input/detect.rs`: a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the pictures
- [QTIF](../q/qtif.md): has the same kind of description of a picture

## Technical specification

Numbers have the high byte first. The file has 01 00, the number of pictures (2), and then for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of everything for this picture, with these 4 bytes |
| 4 | 14 | unknown |
| 18 | 4 | size d of the description, with these 4 bytes |
| 22 | d − 4 | rest of the description; begins with `jpeg` |
| 18 + d | | the JPEG file |

## Open questions and notes

- With the letters `JFIF` at 0x72 the description has 86 bytes. Its size at the start, the letters `jpeg` after it and the 86 bytes fit the image description of QuickTime. The reader doesn't say so.
- Still to find: maker and year of the disc
- Still to find: the 14 unknown bytes before each description

## Sources

- Date: no source
- [NihAV EOFDEC](https://nihav.org/eofdec.html)
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
