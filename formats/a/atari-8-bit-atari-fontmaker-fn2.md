---
id: atari-8-bit-atari-fontmaker-fn2
name: "Atari 8-bit Atari FontMaker FN2"
also_known_as: ["FN2"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fn2"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["matosimi"]
first_released: "~2003"
date_basis: "estimate, with a sourced limit of >=2003"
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

# Atari 8-bit Atari FontMaker FN2

Two Atari 8-bit fonts in one file, from Atari FontMaker, a font editor for Windows.

## How to recognise it

The file has 2,048 bytes and no signature.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 2,048 bytes, two fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari FontMaker](https://github.com/matosimi/atari-fontmaker), the program and its source

## Samples

None recorded yet.

## Original software

- [Atari FontMaker](https://github.com/matosimi/atari-fontmaker), Windows, open source. A user reports that newer versions load `.fn2` files but no longer save them whole.

## Related formats

- [Atari 8-bit bitmap font](../a/atari-8-bit-bitmap-font.md): one font in the same form

## Technical specification

From RECOIL's source. Two fonts of 1,024 bytes follow each other. Each has 128 characters of 8 bytes, one byte per row of 8 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Atari FontMaker](http://matosimi.websupport.sk/atari/atari-fontmaker/) (the program's first version)
- [recoil: `recoil.fu` line 18458](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18458)
- [Atari FontMaker](http://matosimi.websupport.sk/atari/atari-fontmaker/)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeFn2`
