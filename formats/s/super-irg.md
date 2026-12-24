---
id: super-irg
name: "Super IRG"
also_known_as: []
kinds: ["raster"]
extensions: ["irg", "ir2"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Super IRG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["superIRG"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Super IRG

Pictures from Super IRG and Super IRG 2, which are graphics programs for the Atari 8-bit computers.

## How to recognise it

The first byte is 1. An `.irg` file has 18,310 bytes and an `.ir2` file has 18,314.

## Versions and variants

| Extension | Program | Colour bytes |
|---|---|---|
| `.irg` | Super IRG | 5 |
| `.ir2` | Super IRG 2 | 9 |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both kinds; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RECOIL's reader](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179): `DecodeAtari8Ice`, modes 1 and 2

## Samples

- [dexvert samples: superIRG](https://sembiance.com/fileFormatSamples/image/superIRG/)

## Original software

None recorded yet.

## Related formats

- [Atari 8-bit Super-IRG font](../a/atari-8-bit-super-irg-font.md): letters for the same screen mode
- [Interlace Character Editor](../a/atari-8-bit-interlace-character-editor.md): fonts for this mode and others, with a table of the modes
- [DIN](../d/din.md) and [ICE (Atari)](../i/ice-atari.md): pictures built in the same way

## Technical specification

From RECOIL's source. A picture has 320×192 pixels and is made of 40×24 characters with shapes of its own. There are two such screens, shown in turn, so that their colours mix.

| Part | Size in `.irg` | Size in `.ir2` |
|---|---|---|
| the number 1 | 1 | 1 |
| colours | 5 | 9 |
| character shapes | 16,384 | 16,384 |
| first screen, one character per byte, row by row | 960 | 960 |
| second screen | 960 | 960 |

The first colour is the background. In `.irg` files the four other colours follow. In `.ir2` files each of the four comes twice, first for the first screen and then for the second.

The shapes are in eight blocks of 2,048 bytes, one for every three rows of the screen. The first 1,024 bytes of a block are 128 characters for the first screen, the other 1,024 those for the second. A character has 8 bytes with two bits per pixel. The highest bit of a screen byte doesn't choose a character: it exchanges the third of the four colours for the last one.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Super_IRG), CC0
- [recoil: `recoil.fu` line 19179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179)
