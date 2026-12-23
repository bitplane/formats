---
id: bigtiff
name: "BigTIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["tif", "tiff"]
mime_types: []
platforms: []
developers: []
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "BigTIFF"
  pronom: ["fmt/1917"]
  wikidata: []
  loc: ["fdd000328"]
  dexvert: ["bigTIFF"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# BigTIFF

No description yet.

## How to recognise it

Files begin with `49 49 2B 00 08 00 00 00` (little-endian BigTIFF), or `4D 4D 00 2B 00 08 00 00` (big-endian BigTIFF).

Names other tools give it: `ZoomifyImageFormat bitmap`, `BigTIFF bitmap`, `deark: tiff (BigTIFF)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| BigTIFF | not given | [fmt/1917](https://pronom.nationalarchives.gov.uk/fmt/1917) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| GIMP | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [](https://libtiff.gitlab.io/libtiff/), starting with version 4.
- [Fork of libtiff](http://bigtiff.org/), apparently unofficial fork of libtiff which originated with Aperio, now part of Leica Biosystems.

## Documentation

### More links

- [AWare Systems BigTIFF page](http://www.awaresystems.be/imaging/tiff/bigtiff.html)
- [BigTIFF Proposal](https://libtiff.gitlab.io/libtiff/bigtiffpr.html)

## Samples

- <ftp://ftp.graphicsmagick.org/pub/tiff-samples/>
- <http://awaresystems.be/imaging/tiff/bigtiff/BigTIFFSamples.zip>
- [dexvert samples: bigTIFF](https://sembiance.com/fileFormatSamples/image/bigTIFF/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Overview

BigTIFF is a [TIFF](../t/tiff.md)-like image file format, which supports larger files and data structures than does TIFF. It is logically almost identical to TIFF, though it is not compatible with it.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.loc.gov/preservation/digital/formats/fdd/fdd000328.shtml>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BigTIFF), CC0
- [dexvert: `src/format/image/bigTIFF.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bigTIFF.js)
