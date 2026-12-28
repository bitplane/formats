---
id: ganbarion-jtex
name: "jIMG texture (Ganbarion)"
also_known_as: ["JTEX"]
kinds: ["texture"]
extensions: ["jtex"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Ganbarion"]
first_released: "<=2013"
date_basis: "sourced limit: the year of a game by the maker"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# jIMG texture (Ganbarion)

The textures of games by the Japanese studio Ganbarion on the Nintendo 3DS, such as One Piece: Unlimited World Red. One file is one picture.

## How to recognise it

Begins with the text `jIMG`. The next four bytes are the size of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_ganbarion/Images/Jtex.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Jtex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_ganbarion/Images/Jtex.cs): the reader this page follows
- [Picoripi](https://github.com/rashevskyv/Picoripi): a tool for translations that has code for the same file. Most of its changes carry the mark of an AI helper, so it is weak evidence and wasn't used here

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Unlimited World Red" together with "3DS" or "CIA", and for "Dragon Ball" together with "Ganbarion". Only versions of the first game for other consoles were found.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): Nintendo's own texture file for the console

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `jIMG` |
| 0x04 | 4 | size of the file |
| 0x08 | 2 | width |
| 0x0A | 2 | height |
| 0x0C | 1 | format |
| 0x0D | 1 | number of values that follow, N |
| 0x0E | 2 | not known |
| 0x10 | 4 × N | not known |
| then | 2 | not known |
| | 2 | where the picture data begins |
| | 4 | size of the picture data |

| Format | Pixels |
|---|---|
| 0 | 32 bits, in the file alpha, blue, green, red |
| 8, 15 | ETC1 |
| 11 | ETC1 with 4 bits of alpha |
| 16 | 8 bits of alpha alone |

The stored picture has sides that are powers of two and is in the tile order of the console, tiles of 8 × 8 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, One Piece: Unlimited World Red](https://en.wikipedia.org/wiki/One_Piece:_Unlimited_World_Red): the game by Ganbarion came out in 2013. The format may be older
- [Kuriimu2, `Jtex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_ganbarion/Images/Jtex.cs)
- [Picoripi](https://github.com/rashevskyv/Picoripi)
