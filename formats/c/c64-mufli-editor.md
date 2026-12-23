---
id: c64-mufli-editor
name: "C64 MUFLI Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["muf", "mup"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~2006"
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

# C64 MUFLI Editor

A picture from MUFLI Editor for the Commodore 64. It lays movable objects (sprites) over the whole picture and changes colours every second line, for many colours at full detail.

## How to recognise it

There is no signature. The extension is `.muf`, or `.mup` for packed files. A plain file has exactly 21,826 bytes.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MUF | not found | Plain | [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| MUP | not found | Packed; read from the end to the start, with a mark in the third byte | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 21,826 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMuf` and `DecodeMup`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [NUFLI Editor](../c/c64-nufli-editor.md): a later format of this kind that covers the full width
- [MUIFLI Editor](../c/c64-muifli-editor.md): two such pictures shown in turn

## Technical specification

From RECOIL's source. The picture shows 296 × 200 pixels, one bit each. For every two lines there are two colours for each group of 8 pixels. The sprites, twice as wide as usual, supply more colours behind them.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=35737>, a site that refuses automated readers
- [recoil: `recoil.fu` line 12338](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12338)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
