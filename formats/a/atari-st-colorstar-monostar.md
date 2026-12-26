---
id: atari-st-colorstar-monostar
name: "Atari ST ColorSTar / MonoSTar"
also_known_as: ["ColorSTar BIL", "ColorSTar OBJ", "MonoSTar OBJ"]
kinds: ["raster"]
extensions: ["bil", "obj"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "?1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["colorSTar"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari ST ColorSTar / MonoSTar

Pictures and parts of pictures from two paint programs for the Atari ST: ColorSTar, for colour, and MonoSTar, for black and white.

## How to recognise it

There is no signature.

| Extension | Length | Begins with |
|---|---|---|
| `.bil` | 32,034 bytes | two zero bytes |
| `.bil` | 32,032 bytes | the 16 colours |
| `.obj` from MonoSTar | depends on the picture | width, height, then `00 01` at offset 4 |
| `.obj` from ColorSTar | depends on the picture | 16 decimal numbers written as text, one on each line |

`.obj` is better known for 3D models.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Screen (`.bil`), 32,034 bytes | not found | The same as a low-resolution DEGAS picture | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| Screen (`.bil`), 32,032 bytes | not found | The same, but without the two zero bytes in front; RECOIL's source names GFA Artist for this layout | as above |
| MonoSTar object (`.obj`) | not found | Black and white, any size | as above |
| ColorSTar object (`.obj`) | not found | 16 colours, any size | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: screens .bil and objects .obj of any size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

A decoder in [bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c), a set of picture readers for the Amiga, reads both kinds of `.bil`, but not `.obj`. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBil`, `DecodeObj`
- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c): the two layouts of `.bil`. It was compared with RECOIL, so it isn't an independent source ([notes on the change](https://github.com/bitplane/datatypes/pull/46)).

## Samples

- [dexvert samples: colorSTar](https://sembiance.com/fileFormatSamples/image/colorSTar/)

## Original software

None recorded yet.

## Related formats

- [DEGAS](../d/degas-image.md): screens have the same layout as its `.pi1` files

## Technical specification

From RECOIL's source. Numbers are big-endian.

### Screens (`.bil`)

A picture of 320 × 200 pixels in 16 colours. The colours take 32 bytes, 2 bytes for each: three bits for red, green and blue in `0000 0RRR 0GGG 0BBB`. The pixels take 32,000 bytes and are a copy of the screen memory: rows of 160 bytes, in which every 16 pixels take four 2-byte words, one for each bit of the colour number, the lowest bit first.

| Length of the file | Colours at | Pixels at |
|---|---|---|
| 32,032 | 0 | 32 |
| 32,034 | 2, after two zero bytes | 34 |

### MonoSTar objects (`.obj`)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width less one |
| 2 | 2 | height less one |
| 4 | 2 | 1 |
| 6 | | pixels, one bit each, the highest bit on the left; 0 is white and 1 is black. Each row is filled up to a multiple of 16 pixels |

### ColorSTar objects (`.obj`)

First come the 16 colours, each written as a decimal number in text with a line end (CR LF) after it. The number stands for the same `0RGB` value as in a screen, so the highest is 1,911 (hexadecimal `777`, white). Then:

| Offset from there | Size | Meaning |
|---|---|---|
| 0 | 2 | width less one |
| 2 | 2 | height less one; RECOIL accepts at most 255 here |
| 4 | 2 | 4 |
| 6 | | pixels in 4 bitplanes, as in a screen; each row is filled up to a multiple of 16 pixels (8 bytes) |

The file ends with the last pixel.

## Open questions and notes

- The notes of [bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c) say that MonoSTar also saved whole screens as `.art`, 32,000 bytes of 640 × 400 pixels in black and white. No other source for this was found.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 13093](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13093)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBil`, `DecodeObj`
- [AtariUpToDate: colour paint programs](https://atariuptodate.de/en/categories/paint-programs-color)
- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c)
- [notes on the change](https://github.com/bitplane/datatypes/pull/46)
