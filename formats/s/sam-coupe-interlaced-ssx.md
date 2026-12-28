---
id: sam-coupe-interlaced-ssx
name: "SAM Coupe interlaced / SSX"
also_known_as: []
kinds: ["raster"]
extensions: ["lce", "ssx"]
mime_types: []
platforms: ["SAM Coupé"]
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["samCoupeInterlaced", "samCoupeSSX"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# SAM Coupe interlaced / SSX

Two kinds of picture for the SAM Coupé home computer. `.lce` joins two screens to double the height. `.ssx` is a plain copy of a screen in any mode.

## How to recognise it

No signature. The length tells the kind.

## Versions and variants

| Extension | Length | Picture |
|---|---|---|
| `.lce` | 49,234 | two mode 4 screens, 256x384 |
| `.ssx` | 6,928 | mode 1, 256x192 |
| `.ssx` | 12,304 | mode 2, 256x192 |
| `.ssx` | 24,580 | mode 3, 512x192, 4 colours |
| `.ssx` | 24,592 | mode 4, 256x192, 16 colours |
| `.ssx` | 98,304 | 512x192, one byte per pixel, 128 colours |

From [RECOIL's `recoil.fu`, line 9024](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9024). An `.lce` file is longer if it changes colours part way down.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |
| zx-image (PHP) | reads `.ssx`; no writing |
| [ssx](https://github.com/flatduckrecords/ssx) (ZX Spectrum Next) | shows the two kinds of `.ssx` with 24,580 and 24,592 bytes; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zx-image: ssx](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/ssx.md): the five lengths of `.ssx` and the kind with one byte for a pixel
- [Manual of the ssx viewer](https://github.com/flatduckrecords/ssx/blob/9fb4b2d6940b971fd2b79758856b05339de4d720/README.md)

## Samples

- [dexvert samples: samCoupeInterlaced](https://sembiance.com/fileFormatSamples/image/samCoupeInterlaced/)
- [dexvert samples: samCoupeSSX](https://sembiance.com/fileFormatSamples/image/samCoupeSSX/)

## Original software

Not found. No program that is said to write `.lce` or `.ssx` is named in the list of the [SAM Coupé collection of TOSEC](https://archive.org/details/Sam_Coupe_TOSEC_2012_04_23). In its folder of demos on `.dsk` disks it has `ZZZ-UNK-interlaced rgb viewer pics (19xx) (pd).zip`, a viewer for interlaced pictures; whether it uses `.lce` is not known. The usual paint programs of the computer are on the page [SAM Coupé Mode 4](../s/sam-coup-mode-4.md).

## Related formats

- [SAM Coupé Mode 4](../s/sam-coup-mode-4.md)
- [SAM Coupé modes 1 to 3](../s/sam-coupe-screen-mode-1-3.md)

## Technical specification

An `.lce` file is two [mode 4](../s/sam-coup-mode-4.md) files, one after the other. Each has its own palettes, its own changes of colour and its own end byte. The first gives rows 0, 2, 4 and so on of the picture, the second rows 1, 3, 5.

An `.ssx` file has the picture first and then one palette, without the list of changes. Colour bytes are explained at [modes 1 to 3](../s/sam-coupe-screen-mode-1-3.md).

| Length | Pixels | Attributes | Palette |
|---|---|---|---|
| 6,928 | 0, in the row order of the [ZX Spectrum's screen](../s/scr-zx-spectrum.md) | 6,144, one for 8x8 pixels | 6,912, 16 colours |
| 12,304 | 0, rows from top to bottom | 6,144, one for 8x1 pixels | 12,288, 16 colours |
| 24,580 | 0, 128 bytes in a row, 2 bits for a pixel, leftmost pixel in the highest bits | none | 24,576, 4 colours |
| 24,592 | 0, 128 bytes in a row, 4 bits for a pixel, left pixel in the high half | none | 24,576, 16 colours |
| 98,304 | 0, 512 bytes in a row, one byte for a pixel | none | none: each byte is a colour byte, 0 to 127 |

The mode 2 kind has no gap between pixels and attributes, unlike `.ss2`.

## Open questions and notes

- In the kind with 24,580 bytes RECOIL takes the two bits of a pixel as they are. In `.ss3` files it changes them round. zx-image changes them round in both.
- The repository of zx-image has files for AI tools (`AGENTS.md`, `CLAUDE.md`).

## Sources

- Date: no source
- [recoil: `recoil.fu` line 9024](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9024)
- [zx-image: ssx](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/ssx.md)
- [Manual of the ssx viewer](https://github.com/flatduckrecords/ssx/blob/9fb4b2d6940b971fd2b79758856b05339de4d720/README.md)
