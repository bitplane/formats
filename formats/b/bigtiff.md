---
id: bigtiff
name: "BigTIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["tif", "tiff", "btf", "tf8"]
mime_types: []
platforms: []
developers: ["Adobe", "libtiff"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "BigTIFF"
  pronom: ["fmt/1917"]
  wikidata: []
  loc: ["fdd000328"]
  dexvert: ["bigTIFF"]
opened_by: "library"
status: researched
needs: []
---

# BigTIFF

A TIFF for files of more than 4 gigabytes. It is TIFF with larger numbers for places in the file, and old readers can't open it.

## How to recognise it

The file starts `49 49 2B 00 08 00 00 00` or `4D 4D 00 2B 00 08 00 00`. TIFF has `2A` where BigTIFF has `2B`. The usual extension is `.tif`; the design also proposes `.tf8` and `.btf`.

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
| libtiff | reads and writes, from version 4 on |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Fork of libtiff](http://bigtiff.org/), apparently unofficial fork of libtiff which originated with Aperio, now part of Leica Biosystems.

## Documentation

- [BigTIFF design](https://libtiff.gitlab.io/libtiff/specification/bigtiff.html), from the libtiff project
- [AWare Systems: The BigTIFF File Format](https://web.archive.org/web/2018/https://www.awaresystems.be/imaging/tiff/bigtiff.html), archived copy
- [Library of Congress: BigTIFF](https://www.loc.gov/preservation/digital/formats/fdd/fdd000328.shtml)

## Samples

- <http://awaresystems.be/imaging/tiff/bigtiff/BigTIFFSamples.zip>
- [dexvert samples: bigTIFF](https://sembiance.com/fileFormatSamples/image/bigTIFF/)

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the format it extends

## Technical specification

From the design text, which is based on a proposal by Steve Carlsen of Adobe. The header has 16 bytes: byte order, version 43, the size of a file position (always 8), two zero bytes, and the place of the first list of tags (8 bytes). A list starts with the number of tags (8 bytes). Each tag takes 20 bytes in place of 12: number, type, count (8 bytes), and the value or its place (8 bytes). Three new types with 8 bytes were added: 16, 17 and 18. All else is as in TIFF.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.loc.gov/preservation/digital/formats/fdd/fdd000328.shtml>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BigTIFF), CC0
- [dexvert: `src/format/image/bigTIFF.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bigTIFF.js)
- [BigTIFF design](https://libtiff.gitlab.io/libtiff/specification/bigtiff.html)
- [fmt/1917](https://pronom.nationalarchives.gov.uk/fmt/1917)
