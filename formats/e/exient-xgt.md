---
id: exient-xgt
name: "XGT texture (Exient XGS)"
also_known_as: ["XGST"]
kinds: ["texture"]
extensions: ["xgt"]
mime_types: []
platforms: ["Android"]
developers: ["Exient"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the game Angry Birds Go!"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "specification"]
---

# XGT texture (Exient XGS)

Textures of XGS, the game engine of Exient, used in Angry Birds Go!.

## How to recognise it

The file starts with `XGST`.

## Versions and variants

- In version 2.9 of the game many textures are there four times, for different graphics chips: `.xgt_dxt`, `.xgt_etc`, `.xgt_pvr` and `.xgt_atc`

## What opens it

| Program | What it does |
|---|---|
| [abgtool](https://github.com/omonkeyz/angry-birds-go-rust) | tool for the files of Angry Birds Go!; written with an AI model |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`xgt.rs`](https://github.com/omonkeyz/angry-birds-go-rust/blob/7cd02d36d42b58b652fdc98848de08221d1a0469/abgtool/src/xgt.rs), abgtool: a reader. The whole project was written by an AI model
- [TrID's list](https://mark0.net/soft-trid-deflist-x.html)
- [`FORMATS.md`](https://github.com/omonkeyz/angry-birds-go-rust/blob/7cd02d36d42b58b652fdc98848de08221d1a0469/FORMATS.md), abgtool: all file formats of the game, from versions 1.0.1 and 2.9 for Android

## Samples

None recorded yet.

## Original software

The game Angry Birds Go!:

- [Version 1.0.1](https://archive.org/details/angry-birds-go-1-0-1-en-android) (Android), the version that abgtool describes
- [Version 1.8.7](https://archive.org/details/angry-birds-go-windows-phone) (December 2013, Windows Phone). Whether it has the same files was not checked

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Only from abgtool, which an AI model wrote. No other source was found to check it. Numbers are little-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `XGST` |
| 4 | 4 | version: 001A0920 (hex) in version 1.0.1 of the game, 001C0020 in 2.9 |
| 8 | 1 | number of sizes |
| 12 | 1 | pixel format |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 2 | width in use |
| 22 | 2 | height in use |
| 28 | 4 | length of the pixels |
| 32 | | the pixels, the largest size first |

The pixel formats differ between the two versions. In pixels of 16 bits the colour named first is in the highest bits:

| Version 1.0.1 (hex) | Meaning |
|---|---|
| 2 | RGBA, 4 bits each |
| 3 | RGBA, 8 bits each |
| D | grey and alpha |
| FC | ETC1 |

| Version 2.9 (hex) | Meaning |
|---|---|
| 1 | R5G6B5 |
| 2 | R5G5B5A1 |
| 3 | R4G4B4A4 |
| 4 | R8G8B8A8 |
| 5 | R8G8B8 |
| 6 | R8G8 |
| 7 | grey |
| 8 | grey and alpha |
| C | alpha |
| 18, 19, 1A | DXT1, DXT3, DXT5 |
| 1E, 1F | PVRTC, 4 bits per pixel |
| 23 | ETC1 |
| 25, 27 | ATC |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Angry_Birds_Go!)
- [`xgt.rs`](https://github.com/omonkeyz/angry-birds-go-rust/blob/7cd02d36d42b58b652fdc98848de08221d1a0469/abgtool/src/xgt.rs)
- [TrID's list](https://mark0.net/soft-trid-deflist-x.html)
- [`FORMATS.md`](https://github.com/omonkeyz/angry-birds-go-rust/blob/7cd02d36d42b58b652fdc98848de08221d1a0469/FORMATS.md)
- [Angry Birds Go! 1.0.1](https://archive.org/details/angry-birds-go-1-0-1-en-android)
