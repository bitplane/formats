---
id: portable-bitmap-format
name: "Portable Bitmap Format"
also_known_as: []
kinds: ["raster"]
extensions: ["pbf"]
mime_types: []
platforms: []
developers: ["Thomas Boutell"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "Portable Bitmap Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "original software", "reverse engineering"]
---

# Portable Bitmap Format

PBF (Portable Bitmap Format) was a prototype for the image format that became [PNG](../p/png.md). It was presumably never used for anything, but we document it because it appears in some lists of file formats, and to distinguish it from other formats with similar names. In particular, it should not be confused with [PBM](https://fileformats.archiveteam.org/wiki/Netpbm_formats).

## How to recognise it

Some or all PBF files begin with the ASCII signature "`.PBF`".

## Versions and variants

The published text is the third draft, dated 15 January 1995. It says there are many important changes from the first two, which were not found.

## What opens it

No open reader for the full picture was found.

## Documentation

- [PBF Specification, Third Draft](https://cool.culturalheritage.org/bytopic/imaging/std/pbf.html), 15 January 1995
- [History of PNG](http://www.libpng.org/pub/png/pnghist.html)

## Samples

None recorded yet.

## Original software

- Best starting point available: nothing found yet
- Remark: a draft that led to PNG

## Related formats

- [PNG](../p/png.md): what it became

## Technical specification

High byte first. After `.PBF` come blocks, each with a four-letter type, a length and its data. Types that start with `A` can be skipped. The last block is `EOF`. The draft describes deflate compression and an alpha channel, and assumes a gamma of 1.0.

## Open questions and notes

- prototype of PNG, "presumably never used for anything"
- a published draft exists, so this is a reader to write and not a puzzle

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Portable_Bitmap_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Portable_Bitmap_Format), CC0
- <https://cool.culturalheritage.org/bytopic/imaging/std/pbf.html>
