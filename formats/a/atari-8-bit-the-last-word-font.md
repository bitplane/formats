---
id: atari-8-bit-the-last-word-font
name: "Atari 8-bit The Last Word font"
also_known_as: ["F80"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["f80"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~1999"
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

# Atari 8-bit The Last Word font

Narrow letters for The Last Word, a word processor for Atari 8-bit computers that can show 80 columns of text.

## How to recognise it

There is no signature. The file has 512 bytes. The extension is `.f80`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 512 bytes, 80-column font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeF80`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Atari 8-bit bitmap font](../a/atari-8-bit-bitmap-font.md): the computer's usual font

## Technical specification

From RECOIL's source. The data is 64 characters of 8 bytes, one bit per pixel. RECOIL draws them 16 to a row, as they are. As the letters are half the usual width, each character probably holds two of them, but no source says so.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 18434](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18434)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeF80`
