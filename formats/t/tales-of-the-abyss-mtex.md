---
id: tales-of-the-abyss-mtex
name: "MTEX texture (Tales of the Abyss 3D)"
also_known_as: ["TOTEXK", "XETM"]
kinds: ["texture"]
extensions: ["totexk"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Bandai Namco Games"]
first_released: "<=2011"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MTEX texture (Tales of the Abyss 3D)

The textures of Tales of the Abyss in its version for the Nintendo 3DS. One file is one picture in ETC1.

## How to recognise it

Begins with the text `XETM`, which is `MTEX` backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/MTEX.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `MTEX.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/MTEX.cs): the only reader opened

## Samples

None recorded yet.

## Original software

- [Tales of the Abyss](https://archive.org/details/3ds-tales-of-the-abyss-usa.-7z), Nintendo 3DS, version for the USA

## Related formats

- [TOTX texture (Dragon Ball Heroes)](../d/dragon-ball-heroes-totx.md), [Bandai Namco TXP texture package (NSTP, VTXP)](../b/bandai-namco-txp.md): other textures by the same publisher

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `XETM` |
| 0x04 | 10 | not known |
| 0x0E | 2 | width |
| 0x10 | 2 | height |
| 0x12 | 2 | not known |
| 0x14 | 2 | format: 0 is ETC1, 1 is ETC1 with alpha |
| 0x80 | | picture data |

The stored picture has sides that are powers of two. It is in the tile order of the console, tiles of 8 × 8 pixels with four blocks of 4 × 4 each. The bottom row comes first.

## Open questions and notes

- A project about a translation of the game also has notes on these files, which weren't read.

## Sources

- Date: [Wikipedia, Tales of the Abyss](https://en.wikipedia.org/wiki/Tales_of_the_Abyss): the version for the 3DS came out in 2011
- [Kuriimu2, `MTEX.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/MTEX.cs)
