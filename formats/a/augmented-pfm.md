---
id: augmented-pfm
name: "Augmented PFM"
also_known_as: ["PF4"]
kinds: ["raster"]
extensions: ["pfm"]
mime_types: []
platforms: []
developers: ["Tien-Tsin Wong", "Liang Wan", "Yingge Qu"]
first_released: "~2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Augmented PFM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date"]
---

# Augmented PFM

Augmented PFM, or PF4, is a variant of [Portable Float Map](../p/pfm-portable-float-map.md) (PFM) image format, extended to support transparency. PFM is itself an extension of the [Netpbm formats](https://fileformats.archiveteam.org/wiki/Netpbm_formats).

## How to recognise it

Files begin with ASCII "`PF4`", followed by a whitespace character.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

- [Synthetic HDR Fire Sequence](https://web.archive.org/web/2015/https://www.cse.cuhk.edu.hk/~ttwong/data/hdrfire/hdrfire.html), archived copy: defines the format

## Samples

- [Synthetic HDR Fire Sequence](https://web.archive.org/web/2015/https://www.cse.cuhk.edu.hk/~ttwong/data/hdrfire/hdrfire.html), archived copy: 120 pictures of 768 × 1,024 pixels. Whether the download was archived was not checked.

## Original software

None recorded yet.

## Related formats

- [PFM](../p/pfm-portable-float-map.md): the same without transparency

## Technical specification

From its makers' page. The header is text of three lines: `PF4`, the width and height, and `-1`. In the example each line ends with a carriage return. The pixels follow, row by row from the bottom, with red, green, blue and transparency as 4-byte decimal numbers.

## Open questions and notes

- The page says that code to read and write the format, `pfm.cpp`, comes with the pictures. The pictures were made for a paper of June 2005.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Augmented_PFM), CC0
- [Synthetic HDR Fire Sequence](https://web.archive.org/web/2015/https://www.cse.cuhk.edu.hk/~ttwong/data/hdrfire/hdrfire.html), archived copy
