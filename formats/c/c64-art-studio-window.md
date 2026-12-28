---
id: c64-art-studio-window
name: "C64 Art Studio window"
also_known_as: ["MWI"]
kinds: ["raster"]
extensions: ["mwi", "mwin"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1987"
date_basis: "sourced limit: the year of version 1.2b"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# C64 Art Studio window

A part cut out of a picture in the Advanced Art Studio, a drawing program for the Commodore 64.

## How to recognise it

There is no signature. The extensions are `.mwi` and `.mwin`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: cut-out of any size from a multicolour screen |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMwi`

## Samples

None recorded yet.

## Original software

- [Advanced Art Studio 1.2b](https://archive.org/details/d64_Advanced_Art_Studio_v1.2b_1987_Rainbird_Software) (Rainbird Software, 1987): a disk image

## Related formats

- [Advanced Art Studio](../a/advanced-art-studio.md): the full pictures

## Technical specification

From RECOIL's source. The first byte is not used. The next two give the position of the cut inside its first square. Then come the width in wide pixels and the height, one byte each. After these 5 bytes comes each square of 8 × 8 pixels with 10 bytes: two colours in one byte, a third colour in the next, and 8 bytes of pixels, 2 bits each. The background is not stored; RECOIL uses black.

## Open questions and notes

- RECOIL's format list calls it "Art Studio window".

## Sources

- Date, as a limit: [Advanced Art Studio 1.2b](https://archive.org/details/d64_Advanced_Art_Studio_v1.2b_1987_Rainbird_Software), 1987 by its title
- [recoil: `recoil.fu` line 10915](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10915)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
