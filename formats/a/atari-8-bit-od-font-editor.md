---
id: atari-8-bit-od-font-editor
name: "Atari 8-bit OD Font Editor"
also_known_as: ["ODF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["odf"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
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

# Atari 8-bit OD Font Editor

A set of 128 letters, each 8 × 10 pixels, for Atari 8-bit computers, made with OD Font Editor.

## How to recognise it

There is no signature. The file has 1,280 bytes. The extension is `.odf`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 1,280 bytes, characters 10 lines high |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeOdf`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Atari 8-bit bitmap font](../a/atari-8-bit-bitmap-font.md): the usual font, with letters 8 rows high

## Technical specification

From RECOIL's source. There are 128 characters of 10 bytes. Each byte is a row of 8 pixels, with the leftmost pixel in the highest bit.

## Open questions and notes

- The Polish site atarionline.pl lists the program as OD Fonts Editor. No author or date was found.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 18471](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18471)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeOdf`
