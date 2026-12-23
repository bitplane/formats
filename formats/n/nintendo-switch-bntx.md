---
id: nintendo-switch-bntx
name: "Nintendo Switch BNTX"
also_known_as: []
kinds: ["texture"]
extensions: ["bntx"]
mime_types: []
platforms: ["Nintendo Switch"]
developers: ["Nintendo"]
first_released: "2017"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Nintendo Switch BNTX

A container for textures in games for the Nintendo Switch. One file can hold many textures.

## How to recognise it

Begins with `BNTX` and four zero bytes. The extension is `.bntx`.

## Versions and variants

The description below is for version 4.1.0 of Nintendo's library. Others were not found.

## What opens it

| Program | What it does |
|---|---|
| [BNTX-Extractor](https://github.com/aboood40091/BNTX-Extractor) (Python) | takes the textures out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bntx](https://epd.zeldamods.org/wiki/Bntx), EPD Wiki

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo 3DS CTPK, BFLIM and BCLIM](../n/nintendo-3ds-ctpk.md): textures on an older console
- [DDS](../d/directdraw-surface.md): textures on PCs

## Technical specification

From the EPD Wiki, for version 4.1.0. A header of 32 bytes comes first. Then a block marked `NX  ` gives the number of textures, a list of where each one is described, and a table of their names.

Each texture is described in a block marked `BRTI`. It has the size, the format, the number of smaller copies and the place of the pixels. The pixels are in the order that the console's graphics chip uses, and must be put in rows before they can be shown.

## Open questions and notes

- The date is the year in which the console came out.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_Switch>
- <https://github.com/aboood40091/BNTX-Extractor>
- <https://epd.zeldamods.org/wiki/Bntx>
