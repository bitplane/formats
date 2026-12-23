---
id: hs2-postering
name: "HS2 (POSTERING)"
also_known_as: []
kinds: ["raster"]
extensions: ["hs2"]
mime_types: []
platforms: ["PC"]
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
status: draft
needs: ["versions", "specification"]
---

# HS2 (POSTERING)

HS2 is an obscure bi-level [raw bitmap](../r/raw-bitmap.md) format associated with a program called POSTERING, which is associated with something called Handy Scanner 2000.

It is not related to the HS2 format(s) associated with HYSWEEP or HyperRESEARCH.

## How to recognise it

Names other tools give it: `deark: hs2`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| RECOIL | decodes the picture: plain one-colour strip, 840 wide |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [view510.zip](ftp://ftp.icm.edu.pl/pub/garbo/pc/graphics/view510.zip) ([another copy](http://ftp.lip6.fr/pub/pc/garbo/pc/graphics/view510.zip)) - Includes a viewer for MS-DOS, a sample file, and a brief description of the format

## Samples

- [dexvert samples: hs2](https://sembiance.com/fileFormatSamples/image/hs2/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HS2_(POSTERING)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HS2_(POSTERING)), CC0
- [dexvert: `src/format/image/hs2.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hs2.js)
- [recoil: `recoil.fu` line 20656](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20656)
