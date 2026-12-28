---
id: ice-atari
name: "ICE (Atari)"
also_known_as: []
kinds: ["raster"]
extensions: ["icn", "imn", "ipc", "ip2"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ICE (Atari)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iceStar"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# ICE (Atari)

ICE is a set of similar graphics formats for the Atari computers with unknown origin.

Formats:
- ICE CIN (.ICN)
- ICE MIN (.IMN)
- ICE PCIN (.IPC)
- ICE PCIN+ (.IP2)

## How to recognise it

There is no signature. The first byte is 1 in all four kinds. The sizes are 17,350 bytes for `.icn` and `.imn`, 17,354 for `.ipc` and 17,358 for `.ip2`.

## Versions and variants

| Extension | Name | Source |
|---|---|---|
| `.icn` | ICE CIN | ArchiveTeam wiki |
| `.imn` | ICE MIN | ArchiveTeam wiki |
| `.ipc` | ICE PCIN | ArchiveTeam wiki |
| `.ip2` | ICE PCIN+ | ArchiveTeam wiki |

RECOIL tells them apart by the extension. An `.ip2` file differs from an `.ipc` file only in having two sets of four of the colours.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of ICE 1.0](https://abbuc.de/%7Ebunsen/SW/Wettbewerb2011/manual/ice.pdf): what the modes Super CIN, Super MIN and Super PCIN do. It describes a font file, not these pictures.
- [RECOIL's reader](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179): `DecodeAtari8Ice`, modes 17 to 19, and `DecodeIp2`.

## Samples

- [dexvert samples: iceStar](https://sembiance.com/fileFormatSamples/image/iceStar/)

## Original software

Not found. Neither archive.org nor the Atari collections it holds have the Interlace Character Editor under this name (on 28 December 2026).

## Related formats

- [Interlace Character Editor](../a/atari-8-bit-interlace-character-editor.md): fonts for the same screen modes
- [Super IRG](../s/super-irg.md) and [DIN](../d/din.md): pictures built in the same way

## Technical specification

From RECOIL's source. A picture has 320×192 pixels and is made of 40×24 characters with shapes of its own. The same characters are shown in two ways in turn, so that the colours mix.

| Part | Size |
|---|---|
| the number 1 | 1 |
| colours | 5, 9 or 13 |
| character shapes | 16,384 |
| screen, one character per byte, row by row | 960 |

| Extension | Colours | Size of the file | Shown as |
|---|---|---|---|
| `.icn` | 712, 708 to 711 | 17,350 | mode 12, and mode 0 with GTIA setting 11 |
| `.imn` | 712, 708 to 711 | 17,350 | mode 12, and mode 0 with GTIA setting 9 |
| `.ipc` | 704 and 712a, 705 to 711, 712b | 17,354 | mode 12, and mode 0 with GTIA setting 10 |
| `.ip2` | 704 and 712a, 705 to 707, 708a, 708b, 709a, 709b, 710a, 710b, 711a, 711b, 712b | 17,358 | as `.ipc` |

The numbers of the colours are places in the computer's memory. `a` is for the view in mode 12, `b` for the other one.

The shapes are in eight blocks of 2,048 bytes, one for every three rows of the screen. The first 1,024 bytes of a block are the 128 characters for the view in mode 12, the other 1,024 those for the second view. Each character has 8 bytes. The highest bit of a screen byte doesn't choose a character: in mode 12 it exchanges one of the colours, 710 for 711.

## Open questions and notes

- CIN, MIN and PCIN are names of screen modes in the [Interlace Character Editor](../a/atari-8-bit-interlace-character-editor.md) of 2011, whose short name is ICE. Whether these pictures come from its author wasn't found.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ICE_(Atari)), CC0
- [recoil: `recoil.fu` line 19544](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19544)
- [Manual of ICE 1.0](https://abbuc.de/%7Ebunsen/SW/Wettbewerb2011/manual/ice.pdf)
- [RECOIL's reader](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179)
