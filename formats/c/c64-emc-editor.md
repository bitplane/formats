---
id: c64-emc-editor
name: "C64 EMC-editor"
also_known_as: []
kinds: ["raster"]
extensions: ["emc"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# C64 EMC-editor

A picture for the Commodore 64 from the EMC-editor. Each line has its own colours.

## How to recognise it

There is no signature. The file has exactly 17,412 bytes. The extension is `.emc`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 17,412 bytes, 192 lines |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeEmc`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Wilcom EMC](../w/wilcom-esd-inp-embroidery.md): embroidery clip art with the same ending
- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line

## Technical specification

From RECOIL's source. After the load address (2 bytes) come eight tables of colours of 1,024 bytes each, one for each line of a square, then the pixels at 8,194 and a further table of colours at 16,386. The background is at 17,411. The picture shows 148 × 192 pixels, 2 bits each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11217](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11217)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
