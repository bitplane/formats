---
id: artmaster88
name: "ArtMaster88"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: ["NEC PC-88"]
developers: []
first_released: "?1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ArtMaster88"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artMaster88"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# ArtMaster88

ArtMaster88 is a graphics program for the NEC-88 computer system.

## How to recognise it

`.img` files start with `SS 0x5F SIF`

Names other tools give it: `ArtMaster88`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: header SS_SIF 0.0, packed colour planes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [Info and code to convert](http://nanyanen.jp/library/readart.html)

## Samples

- [dexvert samples: artMaster88](https://sembiance.com/fileFormatSamples/image/artMaster88/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ArtMaster88), CC0
- [dexvert: `src/format/image/artMaster88.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artMaster88.js)
- [recoil: `recoil.fu` line 9358](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9358)
