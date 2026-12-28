---
id: arcadelab-gfx
name: "ArcadeLab game graphics"
also_known_as: ["Retro64 GFX", "Marbles Deluxe GFX"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gfx"]
mime_types: []
platforms: ["Windows"]
developers: ["ArcadeLab", "Retro64"]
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
needs: ["date", "samples", "second reader"]
---

# ArcadeLab game graphics

Pictures from the games of ArcadeLab and Retro64. A file holds one sheet of pixels and often a list of the cells into which the game cuts it.

## How to recognise it

The first eight bytes are `1XFGCSED`, which is "GFX1" and "DESC" written backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game viewer of dexvert](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/bin/gameViewerLinux/plugins/g_arcade_lab.py) (Python) | shows the sheet and its cells |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [g_arcade_lab.py](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/bin/gameViewerLinux/plugins/g_arcade_lab.py), reader in the game viewer that comes with dexvert

## Samples

None recorded yet.

## Original software

- [Marbles Deluxe](https://web.archive.org/web/20020605232353/http://www.retro64.com:80/marbles.exe), Retro64, the maker's own copy, saved in June 2002, for Windows
- [Bugatron](https://web.archive.org/web/20020605231733/http://www.retro64.com:80/bugatron.exe), the maker's own copy, saved in June 2002
- [Cosmo Bots](https://web.archive.org/web/20051105223137/http://www.retro64.com/cosmobots.exe), the maker's own copy, saved in November 2005
- [Bugatron 1.00](https://archive.org/details/bugatron_100_freeware), December 2000, free
- [Water Bugs](https://archive.org/details/WaterBugs), 2005

None of them was opened for this page. Which of them hold `.gfx` files is not known.

## Related formats

None known.

## Technical specification

From the source of the game viewer. No second reader was found. Numbers are little-endian, 32 bits.

After the first eight bytes come a size and that many bytes, which the reader skips. The rest is a chain of blocks: four letters, written backwards, a size, and the data.

| Letters in the file | Data |
|---|---|
| `OFNI` | width, height, bits per pixel, five more numbers of unknown meaning |
| `PAMC` | 256 palette colours of 3 bytes: red, green, blue. It follows the pixels |
| `EGMI` | the pixels |
| `LBTC` | number of cells, then ten numbers per cell: x, y, width, height and six of unknown meaning |
| `1PIM` | not known, skipped |
| `FDNE` | end |

The top row comes first, and rows are not filled up. With 8 bits, a pixel is a number in the palette. With 16 bits it has 5 bits red, 6 green and 5 blue, with red in the highest bits. With 24 bits the reader takes the bytes as red, green, blue.

The viewer names these games: Gold Miner Joe, Superstar Chefs, Digi Pool, Bricks of Egypt, Bricks of Egypt 2, Funny Faces, Pirates of Treasure Island, Spin & Win, Bricks of Camelot, Bricks of Atlantis, Legend of Aladdin, Spin & Play: Carnival Madness, Pizza Panic.

## Open questions and notes

- TrID and the program Konvertor name Marbles Deluxe by Retro64 for files with this ending. It is not known whether that game uses the very same layout.

## Sources

- Date: no source
- [g_arcade_lab.py](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/bin/gameViewerLinux/plugins/g_arcade_lab.py)
