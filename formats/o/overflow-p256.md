---
id: overflow-p256
name: "Overflow P256 thumbnails"
also_known_as: []
kinds: ["raster"]
extensions: ["p256"]
mime_types: []
platforms: ["Windows"]
developers: ["Overflow"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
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

# Overflow P256 thumbnails

Small pictures of 150 × 112 pixels for the gallery screen of the first visual novel engine of the Japanese maker Overflow. Each has two palettes, one in grey and one in colour.

## How to recognise it

There is no signature. The length of the file is a multiple of 17,824.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs) | turns the pictures into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VNTools-rs, format notes on the first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md): a written description, worked out from the program and checked with all files of one game

## Samples

None recorded yet.

## Original software

No game is linked here. The titles on archive.org were searched. The maker's site refuses automated readers.

## Related formats

- [Overflow plain pictures](../o/overflow-plain-picture.md): other pictures of the same maker without packing

## Technical specification

The file is a row of records of 17,824 bytes without a header. The files seen have 81 of them.

| Offset | Size | Meaning |
|---|---|---|
| 0x000 | 256 | grey value for each number, used while the picture isn't selected |
| 0x100 | 768 | blue, green, red for each number, used while it is selected |
| 0x400 | 16,800 | pixels, one byte each, the top row first |

## Open questions and notes

None recorded yet.

## Sources

- [VNTools-rs, format notes on the first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md)
