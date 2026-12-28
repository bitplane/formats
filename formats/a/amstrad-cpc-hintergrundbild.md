---
id: amstrad-cpc-hintergrundbild
name: "Amstrad CPC HinterGrundBild"
also_known_as: ["HGB"]
kinds: ["raster"]
extensions: ["hgb"]
mime_types: []
platforms: ["Amstrad CPC"]
developers: []
first_released: "?1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hgb"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# Amstrad CPC HinterGrundBild

A two-colour background picture for the Amstrad CPC. The name is German for "background picture". Which program used it was not found.

## How to recognise it

There is no signature. The file is 16,384 bytes long, or 128 more with the computer's disk header. The extension is `.hgb`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 16,384 bytes, one colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeHgb`

## Samples

- [dexvert samples: hgb](https://sembiance.com/fileFormatSamples/image/hgb/)

## Original software

Not found. archive.org and the web were searched for the format and its ending.

## Related formats

- [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md): the same way of storing pixels, in another size

## Technical specification

From RECOIL's source: 512 × 256 pixels, one bit per pixel, in the same order as the computer's screen memory. The colours are not stored; RECOIL uses black and white.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 5835](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5835)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeHgb`
