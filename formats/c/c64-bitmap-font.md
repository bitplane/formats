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

There is no signature. The extension is `.64c`. RECOIL takes files of 10 to 2,050 bytes with a zero as the first byte.

## Versions and variants

There are no versions.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain 8 by 8 letters after a two-byte address |
| agon_64cfontloader | loads the letters on an Agon computer; a program in BBC BASIC |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `Decode64c`
- [agon_64cfontloader](https://github.com/eightbitswide/agon_64cfontloader/tree/13a9d0bd5b9dcc8c2b4892fdcdc671f3e930d52b): describes the file in a few lines and reads it

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CharPad](../c/charpad.md): a later format for character sets

## Technical specification

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | address in memory where the file was saved from, low byte first; it has no use for the letters |
| 2 | 8 for each character | the characters, in the order of the computer's screen codes |

Each character has 8 rows of one byte, top row first. The highest bit is the left pixel, and a set bit is a pixel of the letter. A full set has 256 characters, 2,050 bytes with the address. Many files hold fewer.

There are no colours and no number of characters: it follows from the size of the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 10514](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10514)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [agon_64cfontloader](https://github.com/eightbitswide/agon_64cfontloader/tree/13a9d0bd5b9dcc8c2b4892fdcdc671f3e930d52b)
