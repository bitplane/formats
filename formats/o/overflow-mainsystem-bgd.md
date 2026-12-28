---
id: overflow-mainsystem-bgd
name: "Overflow MainSystem BGD background"
also_known_as: []
kinds: ["raster"]
extensions: ["bgd"]
mime_types: []
platforms: ["Windows"]
developers: ["Overflow"]
first_released: "<=2002"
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

# Overflow MainSystem BGD background

Background pictures of the MainSystem engine of the Japanese visual novel maker Overflow. Each colour of a pixel takes 4 bits, so files always have half the length of the plain picture. Some detail is lost.

## How to recognise it

There is no signature. The first number is width × height × 3 ÷ 2, the next two are width and height, and the fourth is 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs) | turns the picture into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VNTools-rs, format notes on MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md): a written overview
- [VNTools-rs, `graphic.rs`](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/src/graphic.rs): the header, the order of the bits and both tables

## Samples

None recorded yet.

## Original software

No game is linked here. The titles on archive.org were searched. The maker's site refuses automated readers.

## Related formats

- [Overflow CRGB picture](../o/overflow-crgb.md): the event pictures of the same engine, and the `.bgd` files of an older one

## Technical specification

Four 4-byte numbers, the low byte first: length of the pixel data, width, height, 0. The pixels follow, with the bottom row first.

Two pixels take three bytes, with one code of 4 bits per colour:

| Byte | Low half | High half |
|---|---|---|
| 0 | first pixel, blue | first pixel, green |
| 1 | first pixel, red | second pixel, red |
| 2 | second pixel, blue | second pixel, green |

Blue, green and red are decoded by themselves, each through the whole picture. Each starts with value 0 in state 1. A code adds a difference to the value, cut to 8 bits, and gives the next state. Codes 8 to 15 are codes 0 to 7 with the sign turned round and the same next state.

| State | Difference for codes 0 to 7 | Next state |
|---|---|---|
| 0 | 1, 2, 4, 8, 16, 38, 80, 170 | 0, 0, 0, 1, 1, 1, 1, 1 |
| 1 | 2, 4, 6, 12, 24, 48, 96, 192 | 0, 0, 1, 1, 2, 2, 1, 1 |
| 2 | 5, 10, 20, 30, 50, 80, 130, 210 | 1, 1, 2, 2, 2, 2, 1, 1 |

## Open questions and notes

None recorded yet.

## Sources

- [VNTools-rs, format notes on MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md)
- [VNTools-rs, `graphic.rs`](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/src/graphic.rs)
