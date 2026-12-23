---
id: c64-nufli-editor
name: "C64 NUFLI Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["nuf", "nup"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~2010"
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

# C64 NUFLI Editor

A picture from NUFLI Editor for the Commodore 64. Sprites, movable objects, lie over the picture for more colours, and the full width of the screen is used.

## How to recognise it

There is no signature. The extension is `.nuf`, or `.nup` for packed files. A plain file has exactly 23,042 bytes. A packed one has `FD` as its third byte.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| NUF | not found | Plain | [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| NUP | not found | Packed; read from the end to the start, with a mark in the fourth byte | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 23,042 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeNuf` and `DecodeNup`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MUFLI Editor](../c/c64-mufli-editor.md): a similar format for a narrower picture

## Technical specification

From RECOIL's source. The picture has 320 × 200 pixels, one bit each. For every two lines there are two colours for each group of 8 pixels. The colours of the sprites can change every second line; a table for each sprite says when.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=93315>, a site that refuses automated readers
- [recoil: `recoil.fu` line 12370](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12370)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
