---
id: c64-hires-editor
name: "C64 Hires-Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["het"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Topaz Beerline"]
first_released: "<=1991"
date_basis: "sourced limit: the date in the title of the [disk with Hires Editor 1.0](https://archive.org/details/d64_Hires_Editor_V1.0_AFLI_Editor_V2.0_1991-10-21_Topaz_Beerline), 21 October 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hiresEditor"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# C64 Hires-Editor

A picture from Hires-Editor, a drawing program for the Commodore 64. It is fine, but each square of 8 × 8 pixels has only two colours.

## How to recognise it

There is no signature. The extension is `.het`. RECOIL knows plain files of 9,026, 9,217, 9,218 and 9,346 bytes for this layout; Hires-Editor makes the second size.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one-colour bitmap in four sizes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeDd`

## Samples

- [dexvert samples: hiresEditor](https://sembiance.com/fileFormatSamples/image/hiresEditor/)

## Original software

- [Hires Editor 1.0](https://archive.org/details/d64_Hires_Editor_V1.0_AFLI_Editor_V2.0_1991-10-21_Topaz_Beerline), Topaz Beerline, 21 October 1991, for the Commodore 64, on one disk with AFLI Editor 2.0

It was not opened for this page.

## Related formats

- [Advanced Art Studio](../a/advanced-art-studio.md): another drawing program for this computer

## Technical specification

From RECOIL's source. After the load address (2 bytes) come 1,000 bytes with two colours for each square, and at 1,026 the pixels, one bit each. The picture has 320 × 200 pixels. RECOIL also tries files of other sizes as packed ones.

## Open questions and notes

- The C64 format list names Topaz Beerline as the maker, but doesn't describe the format.

## Sources

- Date: the date in the title of the [disk with Hires Editor 1.0](https://archive.org/details/d64_Hires_Editor_V1.0_AFLI_Editor_V2.0_1991-10-21_Topaz_Beerline), 21 October 1991; the first survey named <https://csdb.dk/release/?id=7135>, a site that refuses automated readers
- [recoil: `recoil.fu` line 10732](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10732)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
