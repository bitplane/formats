---
id: nes-chr
name: "NES CHR"
also_known_as: ["CHR ROM", "NES pattern table"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["chr"]
mime_types: []
platforms: ["Nintendo Entertainment System"]
developers: ["Nintendo"]
first_released: "1983"
date_basis: "sourced limit: the year the console came out"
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

# NES CHR

The small pictures, called tiles, from which games for the Nintendo Entertainment System build their screens. A `.chr` file is a copy of the tile memory of a game, as people who change or write games use it.

## How to recognise it

There is no signature. The length is a multiple of 16 bytes, and mostly of 8,192, which is what the console can see at one time.

## Versions and variants

There is only one way to store the tiles.

## What opens it

| Program | What it does |
|---|---|
| [nes-util](https://github.com/qalle2/nes-util) (Python) | `nes_chr_decode.py` makes a PNG, `nes_chr_encode.py` makes a CHR file from a picture |
| CHRxPNG, sengo (open source) | separate converters; not looked at |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PPU pattern tables](https://www.nesdev.org/wiki/PPU_pattern_tables), NESdev Wiki
- [CHR ROM and CHR RAM](https://www.nesdev.org/wiki/CHR_ROM_vs._CHR_RAM), NESdev Wiki: where games keep their tiles

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [NES files (iNES)](https://www.nesdev.org/wiki/INES): whole games; the tiles come after the program code

## Technical specification

A tile is 8×8 pixels with 4 colours and takes 16 bytes. The first 8 bytes hold the low bit of each pixel, one byte for each row. The next 8 bytes hold the high bit. The leftmost pixel is the highest bit.

The file has no palette. The console picks the colours when it draws, and the value 0 is the background or see-through.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_Entertainment_System>
- <https://github.com/qalle2/nes-util>
- <https://www.nesdev.org/wiki/PPU_pattern_tables>
- <https://www.nesdev.org/wiki/CHR_ROM_vs._CHR_RAM>
- <https://www.nesdev.org/wiki/INES>
