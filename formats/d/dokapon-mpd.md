---
id: dokapon-mpd
name: "MPD cell map (Dokapon! Sword of Fury)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["mpd"]
mime_types: []
platforms: ["Windows"]
developers: ["Sting Entertainment"]
first_released: "<=2025"
date_basis: "sourced limit: the game came out for Windows in January 2025, [Wikipedia](https://en.wikipedia.org/wiki/Dokapon%21_Sword_of_Fury)"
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

# MPD cell map (Dokapon! Sword of Fury)

The maps of the PC game Dokapon! Sword of Fury: a large picture with tiles, and a grid that says which tile goes where. Files with the same ending in the Disgaea games are something else.

## How to recognise it

Begins with the text `Cell`. Most files are packed and begin with `LZ77`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Dokapon! Sword of Fury Modding Tools](https://github.com/DiNaSoR/dokaponsof) (Windows) | shows the map and the picture, and exports PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dokapon tools, map format](https://dinasor.github.io/dokaponsof/docs/technical/mpd-format.html). No second description was found. The project was partly written with an AI helper

## Samples

None recorded yet.

## Original software

- [Dokapon! Sword of Fury at Steam](https://store.steampowered.com/app/3077020/DOKAPON_Sword_of_Fury/), Sting, January 2025, for Windows, for sale

## Related formats

- [TEX texture (Sting Entertainment)](../s/sting-tex.md): the texture inside, and the packing
- [SPRANM sprite animation (Dokapon! Sword of Fury)](../d/dokapon-spranm.md): the animations of the game
- [Dokapon font (FNT)](../d/dokapon-fnt.md): the letters of the game

## Technical specification

Numbers have 4 bytes, low byte first, except where said.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 20 | `Cell`, filled up |
| 0x14 | 4 | about where the blocks begin |
| 0x18 | 4 | number of cells |
| 0x1C | 2 + 2 | width and height of the map in tiles |
| 0x20 | 12 for each cell | the cells. The low 2 bytes of the first number are the rectangle in the picture |

The blocks have a head of 24 bytes, a name of 20 bytes and the size with the head, and begin on multiples of 8:

- `TextureParts`: the picture and its rectangles, as in [TEX texture (Sting Entertainment)](../s/sting-tex.md) and [SPRANM sprite animation (Dokapon! Sword of Fury)](../d/dokapon-spranm.md)
- `Map`: width and height (2 bytes each), then a number of 4 bytes for each tile, row by row from the top. The low 2 bytes are the cell. The high ones are flags, for example to mirror it
- `Palette`: the number of palettes, then 256 colours for each, 4 bytes for a colour: red, green, blue, alpha. It is used if the picture isn't a PNG

## Open questions and notes

None recorded yet.

## Sources

- Date: the game came out for Windows in January 2025, [Wikipedia](https://en.wikipedia.org/wiki/Dokapon%21_Sword_of_Fury)
- [Dokapon tools, map format](https://dinasor.github.io/dokaponsof/docs/technical/mpd-format.html)
