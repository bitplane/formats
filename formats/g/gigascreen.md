---
id: gigascreen
name: "Gigascreen"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Gigascreen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxGigascreen"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Gigascreen

Gigascreen is a way to show more colours on the ZX Spectrum. Two normal pictures are shown in turn so fast that their colours mix.

## How to recognise it

Extension `.img`; dexvert also lists `.gsc`. Files are 13,824 or 13,952 bytes long. There is no signature.

## Versions and variants

There is a kind with a 128-byte header before the two pictures (RECOIL).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: GigaScreen](https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes#GigaScreen)

## Samples

- [zxart.ee](https://zxart.ee/eng/graphics/database/pictureType:gigascreen/sortParameter:date/sortOrder:desc/resultsType:zxitem/)
- [dexvert samples: zxGigascreen](https://sembiance.com/fileFormatSamples/image/zxGigascreen/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: two plain ZX Spectrum screens, one after the other. Each has 6,144 bytes of pixels and 768 bytes of colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Gigascreen), CC0
- [recoil: `recoil.fu` line 6741](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6741)
