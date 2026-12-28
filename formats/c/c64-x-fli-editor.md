---
id: c64-x-fli-editor
name: "C64 X-FLI Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["xfl"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1995"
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

# C64 X-FLI Editor

A detailed picture from the X-FLI Editor for the Commodore 64. It has new colours on each line, and movable objects (sprites) add three more.

## How to recognise it

There is no signature. The extension is `.xfl`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed from the end, 192 by 167 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeXfl`

## Samples

None recorded yet.

## Original software

- [X-FLI Converter 2.0](https://archive.org/details/d64_X-FLI_Converter_v2.0_1991_Faces) (Faces, 1991): a disk image

The X-FLI Editor itself was not found on archive.org or zimmers.net. Whether the converter writes these files isn't known.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [Super Hires FLI Editor](../c/c64-super-hires-fli-editor-shf-xl.md): a similar format

## Technical specification

From RECOIL's source. The file is packed and is read from the end to the start, with a mark in the third byte. Unpacked, it has 16,192 bytes: tables of colours for each line, the sprites, and from 8,192 the pixels, one bit each. A list says which colour of a sprite changes on every second line. The picture has 192 × 167 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 12231](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12231)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
