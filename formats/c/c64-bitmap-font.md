---
id: c64-bitmap-font
name: "C64 bitmap font (8x8)"
also_known_as: ["64C"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["64c"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1982"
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

# C64 bitmap font (8x8)

A set of characters for the Commodore 64, copied from memory. The computer shows letters and simple graphics by using such a set.

## How to recognise it

There is no signature. The file has at most 2,050 bytes, and its first byte is zero. The extension is `.64c`.

## Versions and variants

There are no versions.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain 8 by 8 letters after a two-byte address |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `Decode64c`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CharPad](../c/charpad.md): a later format for character sets

## Technical specification

From RECOIL's source. After the load address (2 bytes) come the characters, 8 bytes each, one byte for each row of 8 pixels. A full set has 256 characters.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 10514](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10514)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
