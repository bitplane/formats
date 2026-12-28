---
id: atari-8-bit-multi-color-map
name: "Atari 8-bit Multi Color Map (MCM)"
also_known_as: ["MCM"]
kinds: ["raster"]
extensions: ["mcm"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?2010"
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

# Atari 8-bit Multi Color Map (MCM)

A picture of 160 × 240 pixels in up to 8 colours for Atari 8-bit computers, built from letters and sprites. Which program made it was not found.

## How to recognise it

There is no signature. The file has 11,626 bytes. The extension is `.mcm`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 11,626 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMcm`

## Samples

None recorded yet.

## Original software

Not found. archive.org and the Atari programs at [atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika) were searched for Multi Color Map.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The picture has 160 × 240 pixels. It is made of characters, with sprites laid over them for extra colours, up to 8 in all.

| Offset | Size | Content |
|---|---|---|
| 0 | 10,240 | ten fonts of 1,024 bytes, one for every 3 rows of characters |
| 10,240 | 1,200 | the map: 40 × 30 characters, one byte each |
| 11,440 | | sprites, 30 bytes for each column of them |
| 11,620 | 6 | colours: for the values 0, 1, 2, for 3, for 3 in characters with the top bit set, and for the sprites |

The lower 7 bits of a byte in the map are the number of the character. Each byte of a sprite covers 8 rows, except for the first of them, where RECOIL shows no sprites.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 20017](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20017)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMcm`
