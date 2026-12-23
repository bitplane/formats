---
id: nintendo-bclim-bflim
name: "Nintendo BCLIM / BFLIM"
also_known_as: ["CLIM", "FLIM"]
kinds: ["texture"]
extensions: ["bclim", "bflim"]
mime_types: []
platforms: ["Nintendo 3DS", "Wii U"]
developers: ["Nintendo"]
first_released: "~2011"
date_basis: "estimate, with a sourced limit of >=2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Nintendo BCLIM / BFLIM

Single pictures for the menus and screens of Nintendo games. BCLIM is from the Nintendo 3DS. BFLIM is a later relative with nearly the same layout, found on the Wii U and also on the 3DS.

## How to recognise it

The files begin with the picture itself, so there is no signature at the start. Near the end is a block with the text `CLIM` or `FLIM`, and after it one with `imag`.

## Versions and variants

| Kind | What is different | Source |
|---|---|---|
| `.bclim` | signature `CLIM`; 14 kinds of pixels | [bclimtool](https://github.com/dnasdw/bclimtool/blob/master/src/bclim.h) |
| `.bflim` 2.2.0.0 | signature `FLIM`; the oldest version seen | [Nintendo File Formats](https://nintendo-formats.com/libs/nw/bflim.html) |
| `.bflim` 3.3.0.0 | adds more kinds of pixels | as above |

## What opens it

| Program | What it does |
|---|---|
| [bclimtool](https://github.com/dnasdw/bclimtool) | turns `.bclim` into PNG and PNG into `.bclim` |
| [bflimtool](https://github.com/dnasdw/bflimtool) | the same for `.bflim`; made for the 3DS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Nintendo File Formats: Layout Image (FLIM)](https://nintendo-formats.com/libs/nw/bflim.html)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): sets of textures
- [Nintendo Switch BNTX](../n/nintendo-switch-bntx.md): textures on a later console

## Technical specification

From bclimtool's source and [Nintendo File Formats](https://nintendo-formats.com/libs/nw/bflim.html). The last 4 bytes of the file are the size of the picture data, which leads to the header behind it: the text, a mark for the byte order, the size of the header (20 bytes), the version, the size of the file and the number of blocks.

The block `imag` has the width, the height and the kind of pixels. In BCLIM these go from 4 bits of grey to 32 bits of colour, with the packed kinds ETC1 and ETC1 with alpha. BFLIM on the Wii U has the packed kinds BC1 to BC5 instead, and also says in which order the tiles of the picture are stored.

## Open questions and notes

- The date is a guess from the year of the 3DS, 2011.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_3DS>
- [bclimtool: `bclim.h`](https://github.com/dnasdw/bclimtool/blob/master/src/bclim.h)
- <https://github.com/dnasdw/bflimtool>
- [Nintendo File Formats: Layout Image (FLIM)](https://nintendo-formats.com/libs/nw/bflim.html)
