---
id: color-rle
name: "Color RLE"
also_known_as: []
kinds: ["raster"]
extensions: ["rle"]
mime_types: []
platforms: ["DOS"]
developers: ["Tom Morgan", "Micro-Technologies"]
first_released: "<=1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Color RLE"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Color RLE

Color RLE is an obscure variant of [CompuServe RLE](../c/compuserve-rle.md) graphics format. The format, and DOS software for decoding it, were apparently developed by Tom Morgan of Micro-Technologies. The format may have been tested at a BBS named "The Sound of Music" (sysop: P. Waldinger).

## How to recognise it

- 4 colours: the files start `1B 47 43` (Escape, `GC`)
- 16 colours: `1B 47 45` (Escape, `GE`), if such files exist

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

This comes from an independent secondary source. No files have been opened to test it.

### From the ArchiveTeam wiki

- [crle.zip](http://cd.textfiles.com/gigabytesw/010a/crle.zip) (~1987-01-09)
- [RBBS in a Box V3.1 #1](https://archive.org/details/RBBSIABOX) → ROCK/RLETOOLS.ZIP (~1987-01-14)
- [RBBS in a Box V3.1 #1](https://archive.org/details/RBBSIABOX) → HDNO/GRAFTOOL.ZIP (~1987-02-18)

## Documentation

- [RBBS in a Box V3.1 #1](https://archive.org/details/RBBSIABOX) → HDNO/GRAFTOOL.ZIP → C-RLE.TXT

### More links

- [Rediscovering Compuserve RLE Graphics](https://www.brutman.com/RLE/RLE_Graphics.html) - Briefly discusses Color RLE.
- [516 Area Code BBSes Through History](http://bbslist.textfiles.com/516/) - Lists Sound of Music BBS.

## Samples

- [crle.zip](http://cd.textfiles.com/gigabytesw/010a/crle.zip) → GEORGEC.RLE

## Original software

None recorded yet.

## Related formats

- [CompuServe RLE](../c/compuserve-rle.md): the format it was made from, with black and white only

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

The format supports 4-color CGA-style images. A 16-color format was proposed, but might never have been implemented.

The software exists in a number of collections of old shareware. But it's uncertain that even the 4-color format was actually used, and if so, whether any of the image files survive (other than one sample included with the software).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Color_RLE>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Color_RLE), CC0
- [TrID definitions](https://mark0.net/soft-trid-e.html)
