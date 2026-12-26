---
id: sevgi-engine
name: "Sevgi Engine files (fonts, sprites, tiles, maps)"
also_known_as: ["GAMEFONT", "BOBSHEET", "SPRBANK", "GAMEOBJ", "FNT", "SHT", "SPR", "TLS", "OBJ"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt", "sht", "spr", "tls", "map", "obj"]
mime_types: []
platforms: ["Amiga"]
developers: ["Alper Sönmez"]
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
needs: ["date"]
---

# Sevgi Engine files (fonts, sprites, tiles, maps)

Files of Sevgi Engine, an open-source kit for making games for the older Amigas. An editor turns ordinary Amiga pictures into fonts, sprites and tiles for a game. The font and the sheet of large sprites don't hold a picture of their own: they name an [ILBM](../i/ilbm.md) picture and tell where the parts are.

## How to recognise it

| Ending | What it is | Start |
|---|---|---|
| `.fnt` | font | `GAMEFONT` |
| `.sht` | sheet of BOBs, large movable pictures | `BOBSHEET` |
| `.spr` | bank of hardware sprites | `SPRBANK` |
| `.obj` | list of game objects | `GAMEOBJ` and a zero |
| `.tls` | tiles | no mark |
| `.map` | map of tiles | no mark |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Sevgi Engine and Sevgi Editor (Amiga, open source) | read and write all of them |

## Documentation

The source code is the documentation:

- [`fonts.h`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Code/fonts.h): the font
- [`gameobject.h`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Code/gameobject.h): the BOB sheet, the sprite bank, the hitboxes and the game objects
- [`tilemap.h`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Code/tilemap.h): the map
- [`ConvertTiles/main.c`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Tools/src/ConvertTiles/main.c): how tiles are written
- [`Sevgi_Editor.guide`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Docs/Sevgi_Editor.guide): the editor, and what each file is for

## Samples

- [Sevgi Engine](https://github.com/alpyre/Sevgi_Engine): examples of all kinds beside the source code

## Original software

- [Sevgi Engine 0.195](https://aminet.net/package/dev/c/Sevgi_Engine) at Aminet
- [Sevgi Engine](https://github.com/alpyre/Sevgi_Engine) at GitHub

The program was not run for this page. The layouts below were checked with the examples.

## Related formats

- [ILBM](../i/ilbm.md): the pictures with the letters and the BOBs
- [AMOS Sprite Bank](../a/amos-sprite-bank.md): sprites of another kit for Amiga games

## Technical specification

All numbers have the high byte first. The sizes of the examples fit: one font, one sheet, five sprite banks, two tile sets, two maps and two lists of objects.

### Font

| Bytes | What it is |
|---|---|
| 8 | `GAMEFONT` |
| up to a zero | name of the picture with all letters side by side |
| 1 | type: 0 all letters are equally wide, 1 they aren't |
| 1 | width of a letter; for type 1 the width of the space |
| 1 | height |
| 1 | gap between letters |
| 1 | first letter |
| 1 | last letter |

For type 1 a table of 16-bit numbers follows: where each letter starts in the picture, and one more for the end of the last letter. In the example the last number is 680, the width of the picture.

### Sheet of BOBs

`BOBSHEET`, the name of the picture with a zero, a type byte, and the number of images (16 bits). For a sheet with images of different size, each image then has its width and height, its hot spot (x and y, with sign), its left edge divided by 16 (8 bits) and its top row (16 bits). A sheet of equal images has one width, one height, and the number of columns and rows instead.

| Bit of the type | Meaning |
|---|---|
| 0 | images of different size |
| 1 | sizes take 8 bits |
| 2 | sizes take 16 bits |
| 3 | hitboxes follow |
| 4 | hitboxes take 8 bits for each number |
| 5 | don't interleave the planes in memory |

### Sprite bank

`SPRBANK`, a type byte as above, and the number of images (16 bits). For each image: its offset (16 bits), a byte for the kind of sprite, a byte for the hardware, width, height, and the hot spot. Then the size of the data (16 bits) and the data itself, in the form that the Amiga's sprite hardware reads: two control words, and for each row two words with the two planes. Hitboxes can follow.

In the byte for the kind, bits 0 to 3 give how many hardware sprites the image takes, bit 4 joins pairs of them for more colours, and bits 5 and 6 are the fetch mode of the AGA chips.

### Hitboxes

The number of boxes (16 bits), for each image the number of its first box (16 bits, FFFF for none), and then the boxes: left, top, right, bottom, and the number of the next box (16 bits).

### Tiles and map

A tile set has no head. The tiles are square, usually 16 x 16, and stand one after another. One tile takes width / 8 x height x planes bytes, row by row, with the planes of a row together. The first tile should be empty.

A map has its width and height in tiles (16 bits each) and then the number of the tile for each place (16 bits), row by row.

### Game objects

`GAMEOBJ` and a zero, the number of objects (32 bits), and 26 bytes for each. The fields stand in `gameobject.h`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`fonts.h`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Code/fonts.h)
- [`gameobject.h`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Code/gameobject.h)
- [`tilemap.h`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Code/tilemap.h)
- [`ConvertTiles/main.c`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Tools/src/ConvertTiles/main.c)
- [`Sevgi_Editor.guide`](https://github.com/alpyre/Sevgi_Engine/blob/fcf1b2166351911d49baa6641cf7a359075721a2/Docs/Sevgi_Editor.guide)
