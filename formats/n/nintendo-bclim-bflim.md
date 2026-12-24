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
| `.bclim` | signature `CLIM`; 14 kinds of pixels | [bclimtool](https://github.com/dnasdw/bclimtool/blob/c7f99bd9e307974a539932286fee6473ba1f1536/src/bclim.h) |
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

The header has: text (4 bytes), byte order (2), size (2), version (4), size of the file (4), number of blocks (2) and 2 unused bytes. The block `imag` follows: the text (4 bytes), its size (4, always 16), width (2) and height (2). In BCLIM come the kind of pixels (4) and the size of the picture data (4). In BFLIM come the alignment (2), the kind of pixels (1), and a byte whose lower 5 bits are the order of the tiles.

The kinds in BCLIM, from bclimtool:

| Kind | Pixels |
| --- | --- |
| 0, 1 | 8 bits of grey, or of alpha |
| 2, 3 | grey and alpha, 4 or 8 bits each |
| 4 | two colours of 8 bits (HL8) |
| 5, 7, 8 | 16 bits: red, green, blue 5, 6, 5; with alpha 5, 5, 5, 1; or 4, 4, 4, 4 |
| 6, 9 | 24 bits, or 32 with alpha; stored in the order alpha, blue, green, red |
| 10, 11 | ETC1, without and with 4 bits of alpha |
| 12, 13 | 4 bits of grey, or of alpha; the lower half of a byte is first |

The stored BCLIM picture is wider and higher than the real one: both are rounded up to 8, 16, 32 and so on. It is cut into tiles of 8 × 8 pixels, row by row. Inside a tile the pixels run in a Z pattern: the bits of the place, from the lowest, belong in turn to x and y. In kinds 3 and 4 the second part, such as alpha, comes first.

With ETC1 a tile has four blocks of 4 × 4 pixels: top left, top right, bottom left, bottom right. The 8 bytes of a block are in reverse order compared with other ETC1 files. In kind 11 each block has 8 bytes of alpha in front, 4 bits per pixel, going down the columns, the lower half of a byte first. BFLIM on the Wii U has the packed kinds BC1 to BC5 instead, and also says in which order the tiles of the picture are stored.

## Open questions and notes

- The date is a guess from the year of the 3DS, 2011.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_3DS>
- [bclimtool: `bclim.h`](https://github.com/dnasdw/bclimtool/blob/c7f99bd9e307974a539932286fee6473ba1f1536/src/bclim.h)
- <https://github.com/dnasdw/bflimtool>
- [Nintendo File Formats: Layout Image (FLIM)](https://nintendo-formats.com/libs/nw/bflim.html)
