---
id: c64-uifli-editor
name: "C64 UIFLI-editor"
also_known_as: []
kinds: ["raster"]
extensions: ["uif"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1997"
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

# C64 UIFLI-editor

Two UFLI pictures for the Commodore 64 in one file. They are shown in turn, so that their colours mix.

## How to recognise it

There is no signature. The extension is `.uif`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed from the end, two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeUif`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [UFLI-editor](../c/c64-ufli-editor.md): the single picture

## Technical specification

From RECOIL's source. The file is packed and is read from the end to the start, with a mark in the third byte. Unpacked, each picture takes 16,384 bytes: the sprites, then the colours at 4,096, then the pixels at 8,192. Each has 288 × 200 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 12217](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12217)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
