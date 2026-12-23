---
id: atari-8-bit-plama-256
name: "Atari 8-bit Plama 256"
also_known_as: ["PLS"]
kinds: ["raster"]
extensions: ["pls"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1998"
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

# Atari 8-bit Plama 256

A picture of 80 × 96 pixels in 256 colours for Atari 8-bit computers, from the program Plama 256.

## How to recognise it

The file starts with `S101`, the mark of the SFDN packing program. The extension is `.pls`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: SFDN-packed screen of the AP* kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodePls`, `SfdnStream`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Atari MGA](../a/atari-mga.md): also mixes rows of shades and rows of colours

## Technical specification

From RECOIL's source. The file is packed with SFDN, which stores the difference between each half byte and the next in codes of varying length. The size of the unpacked data is at offset 4 (2 bytes, little-endian) and is always 7,680. The unpacked picture has 80 × 96 pixels in 256 colours. Rows of 40 bytes with colours take turns with rows of 40 bytes with shades, four bits per pixel.

## Open questions and notes

- The Polish site atarionline.pl lists the program. No author or date was found.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 17824](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17824)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodePls`, `SfdnStream`
