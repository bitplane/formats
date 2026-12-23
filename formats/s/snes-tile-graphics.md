---
id: snes-tile-graphics
name: "SNES tile graphics (4bpp / mode 7)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sfc", "4bpp"]
mime_types: []
platforms: ["Super Nintendo"]
developers: ["Nintendo"]
first_released: "1990"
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

# SNES tile graphics (4bpp / mode 7)

The way the Super Nintendo game console stores small pieces of pictures, called tiles. Programs for making games save them in files as they are.

## How to recognise it

No signature. A file has no header, so its kind has to be known.

## Versions and variants

| Kind | Colours | Bytes for each tile |
|---|---|---|
| 2bpp | 4 | 16 |
| 4bpp | 16 | 32 |
| 8bpp | 256 | 64 |
| Mode 7 | 256 | 64 |

## What opens it

| Program | What it does |
|---|---|
| SuperFamiconv | makes tiles, maps and palettes from pictures, for this console and others |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://snes.nesdev.org/wiki/Tiles>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A tile is 8x8 pixels. In the first three kinds, the bits of a pixel are spread over several places. Each pair of bytes holds two bits for each of the 8 pixels in a row. The first 16 bytes hold bits 0 and 1 for all rows, the next 16 bytes hold bits 2 and 3, and so on. In Mode 7, each pixel is one byte. The palette is not in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Super_Nintendo_Entertainment_System>
- <https://raw.githubusercontent.com/Optiroc/SuperFamiconv/master/README.md>
- <https://snes.nesdev.org/wiki/Tiles>
