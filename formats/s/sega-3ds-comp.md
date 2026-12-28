---
id: sega-3ds-comp
name: "COMP texture (Sega, Nintendo 3DS)"
also_known_as: []
kinds: ["texture"]
extensions: ["comp"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Sega"]
first_released: ""
date_basis: "no source"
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

# COMP texture (Sega, Nintendo 3DS)

A plain texture from games by Sega on the Nintendo 3DS. A header of 16 bytes is followed by one picture in a format of the console.

## How to recognise it

There is no signature. The first four bytes, low byte first, are the size of the file less 16, and the last 6 bytes of the header are zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/Comp.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Comp.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/Comp.cs) and [`CompSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/CompSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

- [Hatsune Miku: Project Mirai DX](https://archive.org/details/hatsunemikuprojectmiraidxusa.3ds) (Sega, 2015, Nintendo 3DS): the American version

This is a game by Sega. The source of Kuriimu2 names no game, so whether this one has such files isn't known.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): Nintendo's own texture file for the console

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | size of the pixels |
| 0x04 | 1 | format |
| 0x05 | 1 | not known |
| 0x06 | 2 + 2 | width, height |
| 0x0A | 6 | zero |
| 0x10 | | pixels |

The formats are the numbers from 0 to 13 of the console: 0 is 32 bits, 1 is 24 bits, 2 is 16 bits with 5 for a colour and 1 of alpha, 3 is 16 bits with 5, 6 and 5, 4 is 16 bits with 4 for each part, 5 is grey and alpha with 8 bits each, 6 is two channels of 8 bits, 7 is 8 bits of grey, 8 is 8 bits of alpha, 9 is grey and alpha with 4 bits each, 10 is 4 bits of grey, 11 is 4 bits of alpha, 12 is ETC1, 13 is ETC1 with alpha. The pixels are in tiles of 8 × 8, one row of tiles after the other. Inside a tile the bits of x and y are mixed, with x in the lowest bit.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Kuriimu2, `Comp.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/Comp.cs)
- [`CompSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Sega/plugin_sega/Images/CompSupport.cs)
