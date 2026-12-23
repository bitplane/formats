---
id: c64-ufli-editor
name: "C64 UFLI-editor"
also_known_as: []
kinds: ["raster"]
extensions: ["ufl"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["uflEditor"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# C64 UFLI-editor

A picture from the UFLI-editor for the Commodore 64. It has new colours every second line, and wide movable objects (sprites) add one more.

## How to recognise it

There is no signature. The extension is `.ufl`. A plain file has 16,194 bytes.

## Versions and variants

Plain and packed files both exist, with the same extension.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeUfl`

## Samples

- [dexvert samples: uflEditor](https://sembiance.com/fileFormatSamples/image/uflEditor/)

## Original software

None recorded yet.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [UIFLI-editor](../c/c64-uifli-editor.md): two such pictures shown in turn

## Technical specification

From RECOIL's source. After the load address (2 bytes) come the sprites, at 4,098 four tables with two colours per group of 8 pixels, and at 8,194 the pixels, 288 × 200 with one bit each. A byte at 4,081 tells whether the sprites share one colour or have one each. Packed files have a mark in the third byte.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=12670>, a site that refuses automated readers
- [recoil: `recoil.fu` line 12205](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12205)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
