---
id: alfa-system-bmz
name: "Alfa System BMZ"
also_known_as: []
kinds: ["raster"]
extensions: ["bmz"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Alfa System"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader"]
---

# Alfa System BMZ

Pictures from the PlayStation 2 game Abarenbou Princess: 24 bits for each pixel, packed as a whole. The game is by Alfa System.

## How to recognise it

Nothing clear. The first four bytes are skipped by the reader. The game's name and the ending are the best signs.

## Versions and variants

Files with `CARD` or `PHOTO` in their name have two more bytes at the end of the unpacked data.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/alfaSystem.gd) (GDScript) | converts to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `alfaSystem.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/alfaSystem.gd)

## Samples

None recorded yet.

## Original software

The game itself.

## Related formats

- [C's Ware BMZ](../c/cs-ware-bmz.md): another PlayStation 2 picture with this ending, built differently

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | skipped |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 8 | skipped |
| 16 | | packed pixels |

The packed part is a plain Deflate stream, without the head and check sum of zlib. Unpacked it gives three bytes for each pixel: red, green, blue, from the top row down, without padding.

## Open questions and notes

- No other reader was found under this name in GARbro or Verviewer.

## Sources

- Date: [Wikipedia: Alfa System](https://en.wikipedia.org/wiki/Alfa_System). The game came out on 29 November 2001, published by Kadokawa Shoten
- [PS2 Visual Novel Tool, `alfaSystem.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/alfaSystem.gd)
