---
id: atari-8-bit-texture-editor-by-mikey
name: "Atari 8-bit Texture Editor by Mikey"
also_known_as: ["TXE"]
kinds: ["texture"]
extensions: ["txe"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Mikey"]
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["txe"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari 8-bit Texture Editor by Mikey

A picture of 80 × 96 pixels in 16 shades for Atari 8-bit computers, from a texture editor by an author known as Mikey.

## How to recognise it

There is no signature. The file has 3,840 bytes. The extension is `.txe`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 3,840 bytes, 16 shades |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeTxe`

## Samples

- [dexvert samples: txe](https://sembiance.com/fileFormatSamples/image/txe/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The picture has 80 × 96 pixels in 16 shades, four bits per pixel, 40 bytes per row. The original program leaves an empty line below each row.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 16722](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16722)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeTxe`
