---
id: zx-spectrum-szx
name: "ZX Spectrum snapshot (SZX)"
also_known_as: ["zx-state", ".szx snapshot"]
kinds: ["document, catalogue or container"]
extensions: ["szx"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Spectaculator"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# ZX Spectrum snapshot (SZX)

A copy of the memory of a ZX Spectrum in named blocks, made by an emulator. It isn't a picture, but the [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md) of the moment is in it. This page tells how to get at it.

## How to recognise it

`ZXST` at the start.

## Versions and variants

- Version 1.0 to 1.5 of the description. The numbers are at 4 and 5

## What opens it

[libspectrum](https://github.com/speccytools/libspectrum), the library of the emulator Fuse, reads and writes it. It gives the whole memory, not a picture.

## Documentation

- [The zx-state file format](https://www.spectaculator.com/docs/zx-state/intro.shtml), with [header](https://www.spectaculator.com/docs/zx-state/header.shtml), [blocks](https://www.spectaculator.com/docs/zx-state/block.shtml), [ZXSTRAMPAGE](https://www.spectaculator.com/docs/zx-state/rampage.shtml) and [ZXSTSPECREGS](https://www.spectaculator.com/docs/zx-state/specregs.shtml)

## Samples

None recorded yet.

## Original software

- Spectaculator

## Related formats

- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md), the picture inside
- [ZX Spectrum snapshot (SNA)](../z/zx-spectrum-sna.md) and [ZX Spectrum snapshot (Z80)](../z/zx-spectrum-z80.md), other snapshots

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `ZXST` |
| 4 | 1 | main version, 1 |
| 5 | 1 | sub-version |
| 6 | 1 | model: 0 16K, 1 48K, 2 128K, 3 +2, 4 +2A, 5 +3, 6 +3e, 7 Pentagon 128, 8 TC2048, 9 TC2068, 10 Scorpion, 11 SE, 12 TS2068, 13 Pentagon 512, 14 Pentagon 1024, 15 48K NTSC, 16 128Ke |
| 7 | 1 | flags |
| 8 | | the blocks |

A block has a name (4), the size of its data (4), which doesn't count these 8 bytes, and the data. Unknown blocks can be skipped.

**`SPCR`**, state of the picture chip:

| Offset in the data | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | colour of the border, 0 to 7 |
| 1 | 1 | last value for port 0x7FFD, 0 on 16K and 48K. Bit 3 tells which screen is shown |
| 2 | 1 | last value for port 0x1FFD, or 0xEFF7 on the Pentagon 1024 |
| 3 | 1 | last value for port 0xFE |
| 4 | 4 | 0 |

**`RAMP`**, 16 KB of memory. These blocks come in any order.

| Offset in the data | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | bit 0: packed with zlib |
| 2 | 1 | number of the page |
| 3 | | the page, size of the data minus 3 |

The screen is the first 6912 bytes of page 5, which every model has. On the 128K models the second screen is at the start of page 7.

## Open questions and notes

- The description gives the models and the flag for packing only by names. The numbers come from libspectrum, the library of the emulator Fuse.
- That bit 3 of the port chooses the screen, and that the second one is in page 7, comes from general knowledge of the computer, not from the description.
- The Timex models have more kinds of screen, which aren't covered here.
- libspectrum was compared for the models and the memory blocks only.

## Sources

- Date: no source
- [The zx-state file format](https://www.spectaculator.com/docs/zx-state/intro.shtml)
- [header](https://www.spectaculator.com/docs/zx-state/header.shtml)
- [blocks](https://www.spectaculator.com/docs/zx-state/block.shtml)
- [ZXSTRAMPAGE](https://www.spectaculator.com/docs/zx-state/rampage.shtml)
- [ZXSTSPECREGS](https://www.spectaculator.com/docs/zx-state/specregs.shtml)
- [`szx.c` of libspectrum](https://github.com/speccytools/libspectrum/blob/0518d5c559bc71580300e2089376ac5d56df5d56/szx.c)
