---
id: c64-super-hires-interlace-fli-editor
name: "C64 Super Hires Interlace FLI Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["sif"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1998"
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

# C64 Super Hires Interlace FLI Editor

A small, detailed picture for the Commodore 64. It joins three tricks: new colours on each line, movable objects (sprites) on top, and two images shown in turn.

## How to recognise it

There is no signature. The extension is `.sif`. An Atari format, with files of 2,048 bytes, uses the same extension.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: two frames packed one after the other |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeC64Sif`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [Super Hires FLI Editor](../c/c64-super-hires-fli-editor-shf-xl.md): the single picture

## Technical specification

From RECOIL's source. The file holds two packed images one after the other. Each starts with an address (2 bytes) that gives its length, and a mark; it is unpacked from its end. The last four bytes of the file are the colours of the sprites. Each image has 96 × 167 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=101839>, a site that refuses automated readers
- [recoil: `recoil.fu` line 12163](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12163)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
