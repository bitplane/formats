---
id: nec-pc-98-artv
name: "NEC PC-98 ARTV"
also_known_as: []
kinds: ["raster"]
extensions: ["arv"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "documentation", "samples", "original software"]
---

# NEC PC-98 ARTV

A packed picture for NEC's PC-98 computers, 640×400 pixels with 16 colours. RECOIL calls it ARTV. It has the same layout as ArtMaster88 pictures from the PC-88.

## How to recognise it

Begins with the text `SS_SIF    0.0`. The extension is `.arv`. ArtMaster88 `.img` files begin in the same way.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: same header SS_SIF 0.0 and same decoder as ArtMaster88 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Letters at bytes 16 to 18 say which parts are there: `I` and `B` for two extra blocks that RECOIL skips, and `R` for a palette. The letters `BRG` at byte 19 give the order of the colour planes. The width and height follow from byte 24. RECOIL accepts only a width of 640.

The palette has 8 or 16 entries of 6 bytes, with 4 bits for each colour. The planes follow, packed with run-length coding.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 9358](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9358)
- [RECOIL's list of formats](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/formats.xml)
