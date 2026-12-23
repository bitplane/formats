---
id: paintshop
name: "PaintShop (Atari ST)"
also_known_as: []
kinds: ["raster"]
extensions: ["da4", "psc"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "PaintShop (Atari ST)"
  pronom: ["fmt/1733"]
  wikidata: []
  loc: []
  dexvert: ["paintShop"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# PaintShop (Atari ST)

PaintShop is a graphics program for the Atari ST line of computers.

## How to recognise it

`.psc` files begin with ASCII "`tm89PS`".

Names other tools give it: `PaintShop plus Compressed bitmap`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| PaintShop Plus Compressed Format | not given | [fmt/1733](https://pronom.nationalarchives.gov.uk/fmt/1733) |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| RECOIL | decodes the picture: packed .psc (header tm89) and plain .da4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [PaintShop Plus v2.03](http://www.atariuptodate.de/en/675/paintshop-plus)

## Samples

- [dexvert samples: paintShop](https://sembiance.com/fileFormatSamples/image/paintShop/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PaintShop_(Atari_ST)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PaintShop_(Atari_ST)), CC0
- [dexvert: `src/format/image/paintShop.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/paintShop.js)
- [recoil: `recoil.fu` line 12552](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12552)
