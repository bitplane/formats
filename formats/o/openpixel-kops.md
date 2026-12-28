---
id: openpixel-kops
name: "OpenPixel tileset (KOPS)"
also_known_as: ["KOPS"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["kops"]
mime_types: []
platforms: []
developers: ["kevidryon2"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "platform"]
---

# OpenPixel tileset (KOPS)

Tilesets of OpenPixel, a small free program for drawing small pictures with the keyboard.

## How to recognise it

The bytes `40 01`. They are the version, as the number 0140 (hexadecimal).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenPixel](https://github.com/kevidryon2/openpixel) | the program itself, free with source |

## Documentation

- [OpenPixel, `main.c`](https://github.com/kevidryon2/openpixel/blob/3218fd6a76b81ae993351c7a7cbb7682f19e2db1/main.c): reader and writer

## Samples

- [`tileset.kops`](https://github.com/kevidryon2/openpixel/blob/3218fd6a76b81ae993351c7a7cbb7682f19e2db1/tileset.kops) and [`tileset.png`](https://github.com/kevidryon2/openpixel/blob/3218fd6a76b81ae993351c7a7cbb7682f19e2db1/tileset.png) in the source of OpenPixel

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The program writes its memory to the file as it is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version |
| 2 | 4 | length of the macro |
| 6 | 4000 | macro, 1000 numbers |
| 4006 | | tiles: 257 blocks of 64×64 numbers of 4 bytes |

The last block is the clipboard. Colours are numbers in a fixed palette of 256 colours, with 3 bits for red, 3 for green and 2 for blue.

## Open questions and notes

- The sizes are for a computer on which the C type `int` has 4 bytes.

## Sources

- Date: no source
- [OpenPixel, `main.c`](https://github.com/kevidryon2/openpixel/blob/3218fd6a76b81ae993351c7a7cbb7682f19e2db1/main.c)
