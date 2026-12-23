---
id: stl-zx-spectrum
name: "STL (ZX Spectrum)"
also_known_as: []
kinds: ["raster"]
extensions: ["stl"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "STL (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxStellar"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# STL (ZX Spectrum)

STL (ZX Spectrum) is a graphics format for the ZX Spectrum. STL stands for Stellar.

## How to recognise it

`.stl` files are exactly 3072 bytes long

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout comes from RECOIL.

## Samples

- [zxart.ee](https://web.archive.org/web/20251001020334/https://zxart.ee/eng/graphics/database/pictureType:stellar/sortParameter:date/sortOrder:desc/resultsType:zxitem/) (archived copy)
- [dexvert samples: zxStellar](https://sembiance.com/fileFormatSamples/image/zxStellar/)

## Original software

None recorded yet.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

Two pictures of 64x48 blocks that are shown in turn, so that their colours mix. A block is 4x4 pixels. Each byte gives the colours of two blocks side by side, three bits each, and one bit makes both bright. The bytes of the two pictures take turns, two by two. From [RECOIL's `recoil.fu`, line 6817](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6817).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/STL_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 6817](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6817)
