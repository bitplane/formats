---
id: c64-hireslace-editor
name: "C64 Hireslace Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["hle"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1994"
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

# C64 Hireslace Editor

A picture for the Commodore 64 made of two fine images shown in turn, so that their colours mix.

## How to recognise it

There is no signature. The file has exactly 32,770 bytes. The extension is `.hle`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 32,770 bytes, two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeHle`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Vertical Hires Interlace Editor](../c/c64-vertical-hires-interlace-editor.md): the same idea

## Technical specification

From RECOIL's source. The pixels of the two images start at 2 and 24,578, and their tables with two colours per square at 8,194 and 16,386. Each has 320 × 200 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11041](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11041)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
