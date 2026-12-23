---
id: amstrad-plus-scr-kit
name: "Amstrad plus SCR + KIT"
also_known_as: []
kinds: ["raster"]
extensions: ["scr", "kit"]
mime_types: []
platforms: ["Amstrad CPC"]
developers: ["Amstrad"]
first_released: "~1991"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Amstrad plus SCR + KIT

Screens for the Amstrad CPC plus computers, which could choose colours from 4,096. The picture is a normal screen file, and a second file, `.kit`, holds the colours.

## How to recognise it

There is no signature. The `.kit` file is 160 bytes long: a 128-byte disk header and 32 bytes of colours.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: screens by file size; the .kit file gives the colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `ReadAmstradPaletteFile`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md): the same picture file with the older kind of colours

## Technical specification

From RECOIL's source. The `.scr` file is as described under [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md). The `.kit` file has 16 colours of 2 bytes each after its disk header. It does not store the screen mode, so RECOIL works it out from how many colours are in use: up to 2, up to 4, or more.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Amstrad CPC](https://en.wikipedia.org/wiki/Amstrad_CPC) (the plus computers came out in 1990)
- [recoil: `recoil.fu` line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `ReadAmstradPaletteFile`
