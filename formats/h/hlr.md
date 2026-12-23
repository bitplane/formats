---
id: hlr
name: "HLR"
also_known_as: []
kinds: ["raster"]
extensions: ["hlr"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "HLR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hlr"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# HLR

HLR is a graphics format for the ZX Spectrum. It's also known as a "Attributes Gigascreen" image.

## How to recognise it

`.hlr` files are exactly 1628 bytes long

Names other tools give it: `GigaScreen bitmap`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: GigaScreen](https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes#GigaScreen)

## Samples

- [dexvert samples: hlr](https://sembiance.com/fileFormatSamples/image/hlr/)

## Original software

None found yet.

## Related formats

- [Gigascreen](../g/gigascreen.md): the same idea, with pixels

## Technical specification

From RECOIL: 84 bytes of machine code that show the picture, 8 bytes with a pattern, and two sets of 768 colours from offsets 92 and 860. The computer shows them in turn. There are no other pixels: each square of 8 by 8 has the same pattern.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HLR), CC0
- [recoil: `recoil.fu` line 6805](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6805)
