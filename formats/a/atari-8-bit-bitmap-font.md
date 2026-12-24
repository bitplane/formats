---
id: atari-8-bit-bitmap-font
name: "Atari 8-bit bitmap font (8x8)"
also_known_as: ["FNT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Atari"]
first_released: "~1979"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari 8-bit bitmap font (8x8)

A set of letters for the Atari 8-bit computers, in the form the computer uses in memory. Games and font editors saved them like this.

## How to recognise it

There is no signature. The file has 1,024 bytes, or 1,030 with a load header; RECOIL also accepts 1,025 and 1,026.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: draws the 128 letters; 1,024 bytes, with or without a load header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Fnt`
- [Graph2Font manual](https://g2f.atari8.info/instrukcja_eng.html): `.fnt` files with one or more sets of 1,024 bytes, with or without the 6-byte header of Atari program files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Atari FontMaker FN2](../a/atari-8-bit-atari-fontmaker-fn2.md): two such fonts in one file
- [16x16 font](../a/atari-8-bit-16x16-font.md): the same data arranged as larger letters

## Technical specification

From RECOIL's source. There are 128 characters of 8 bytes. Each byte is a row of 8 pixels, with the leftmost pixel in the highest bit.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 18414](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18414)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Fnt`
- [Graph2Font manual](https://g2f.atari8.info/instrukcja_eng.html)
