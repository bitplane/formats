---
id: hs2-postering
name: "HS2 (POSTERING)"
also_known_as: []
kinds: ["raster"]
extensions: ["hs2"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "HS2 (POSTERING)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hs2"]
opened_by: "open tool"
status: researched
needs: []
---

# HS2 (POSTERING)

HS2 is an obscure bi-level [raw bitmap](../r/raw-bitmap.md) format associated with a program called POSTERING, which is associated with something called Handy Scanner 2000.

It is not related to the HS2 format(s) associated with HYSWEEP or HyperRESEARCH.

## How to recognise it

Names other tools give it: `deark: hs2`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [view510.zip](ftp://ftp.icm.edu.pl/pub/garbo/pc/graphics/view510.zip) ([another copy](http://ftp.lip6.fr/pub/pc/garbo/pc/graphics/view510.zip)) - Includes a viewer for MS-DOS, a sample file, and a brief description of the format

## Samples

- [dexvert samples: hs2](https://sembiance.com/fileFormatSamples/image/hs2/)

## Original software

- [view510.zip](http://ftp.lip6.fr/pub/pc/garbo/pc/graphics/view510.zip), DOS: a viewer, with a sample file (not opened)

## Related formats

None recorded yet.

## Technical specification

From deark and RECOIL: no header. Each line has 105 bytes, which is 840 pixels with one bit each. The number of lines comes from the size of the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HS2_(POSTERING)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HS2_(POSTERING)), CC0
- [dexvert: `src/format/image/hs2.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hs2.js)
- [recoil: `recoil.fu` line 20656](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20656)
