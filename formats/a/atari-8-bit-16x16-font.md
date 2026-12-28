---
id: atari-8-bit-16x16-font
name: "Atari 8-bit 16x16 font (SXS)"
also_known_as: ["SXS"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sxs"]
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
needs: ["date", "samples", "original software"]
---

# Atari 8-bit 16x16 font (SXS)

A set of large letters, 16 × 16 pixels each, for Atari 8-bit computers. Which program made it was not found.

## How to recognise it

The file has 1,030 bytes: a 6-byte load header of the Atari's disk system and 1,024 bytes of font.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 1,030 bytes with a program header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeSxs`

## Samples

None recorded yet.

## Original software

Not found. The program is not known. The list of Atari graphics programs at [atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika) was looked through.

## Related formats

- [Atari 8-bit bitmap font](../a/atari-8-bit-bitmap-font.md): the same data for letters of 8 × 8 pixels

## Technical specification

From RECOIL's source. The data is an ordinary Atari font of 128 characters, 8 bytes each. Four characters make one letter of 16 × 16 pixels: in the order top left, top right, bottom left, bottom right.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 18444](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18444)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeSxs`
