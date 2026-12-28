---
id: realms-of-chaos-graphics
name: "Realms of Chaos graphics"
also_known_as: ["SPR", "BG", "MBG", "MFG"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr", "bg", "mbg", "mfg", "vga", "pal"]
mime_types: []
platforms: ["DOS"]
developers: ["Apogee Software"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date"]
---

# Realms of Chaos graphics

The pictures of Realms of Chaos, a DOS platform game from 1995. The figures, the plain background tiles and the tiles with clear parts have one format each. All have 256 colours. They are in the game's archive, `ROC.DAT`: 140 files of figures, 22 of plain tiles and 28 of tiles with clear parts.

## How to recognise it

No signature. A `.spr` file starts with its own name. The size of a `.bg` file is a multiple of 256. A `.mbg` or `.mfg` file starts with 129 rising 2-byte offsets, and the last one plus 258 is the size of the file.

## Versions and variants

| Ending | Content |
|---|---|
| `.spr` | frames of a figure |
| `.bg` | background tiles, 16 × 16, no clear pixels |
| `.mbg`, `.mfg` | 128 tiles of 16 × 16 with clear parts, for behind and in front of the player |
| `.vga` | a full picture: 768-byte palette, then 320 × 200 bytes |
| `.pal` | a palette of 768 bytes |

## What opens it

| Program | What it does |
|---|---|
| [realms-of-chaos-sdl](https://github.com/musicman3569/realms-of-chaos-sdl) (the game rebuilt for today's systems, made with the help of AI: its commits name Claude as co-author) | draws all of them. Its script `extract_gfx.py` saves them as PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [Realms of Chaos Sprite Format](https://moddingwiki.shikadi.net/wiki/Realms_of_Chaos_Sprite_Format), [Background Tiles](https://moddingwiki.shikadi.net/wiki/Realms_of_Chaos_Tileset_Format) and [Masked Tiles](https://moddingwiki.shikadi.net/wiki/Realms_of_Chaos_Masked_Tileset_Format), by K1n9_Duk3
- realms-of-chaos-sdl: [notes on the files](https://github.com/musicman3569/realms-of-chaos-sdl/blob/9c1a2ec9c9c8630d550b99c5495d71cb90bedfbe/docs/notes.md) and [`extract_gfx.py`](https://github.com/musicman3569/realms-of-chaos-sdl/blob/9c1a2ec9c9c8630d550b99c5495d71cb90bedfbe/tools/extract_gfx.py), from work on the program itself

## Samples

- Inside `ROCSW.DAT` (2,202,068 bytes) of the shareware version, below. They aren't there as single files

## Original software

Realms of Chaos, developed and published by Apogee Software. RGB Classic Games has a [page about it](https://www.classicdosgames.com/game/Realms_of_Chaos.html).
- Shareware: [1roc.zip](https://www.classicdosgames.com/files/games/apogee/1roc.zip), or [on archive.org](https://archive.org/details/ayers-software-repair-realms-of-chaos)
- [Full game](https://archive.org/details/msdos_Realms_of_Chaos_1995) (1995), with `ROC.DAT`

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are little-endian. The layouts follow the VGA card, which spreads four pixels that stand side by side over four planes.

**Plain tiles, `.bg`.** No header. Each tile has 256 bytes: four blocks of 64, for the pixels whose x leaves 0, 1, 2 and 3 when divided by 4. A block goes row by row, four bytes for each. A file has at most 512 tiles.

**Tiles with clear parts.** 128 offsets and an end offset, 2 bytes each, counted from the end of this table, 258. The data of a tile is a list of pairs, a type and a count:

| Type | Meaning |
|---|---|
| 0 | go down by this many rows |
| 1 | this many rows follow, two bytes each: the pixels at x and x + 4 |
| 2 | the same, but only the first byte is drawn |
| 3 | the same, but only the second byte is drawn |
| 4 | go to the next column, x + 1, at the top |
| 5 | the tile ends |

After four columns the drawing goes on at x = 8 in the same way.

**Figures, `.spr`.** The header has 21 bytes: the file name in 16, and five of unknown meaning. Then for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the frame |
| 2 | 1 | height |
| 3 | 1 | width |
| 4 | 8 | where to draw the frame, and its box for hits |
| 12 | 2 | size of the pixel data |
| 14 | 7 | not used in the file; the program keeps memory addresses here |
| 21 | | the pixel data, and after it a 2-byte start position for each column |

A column goes from top to bottom as pairs, a type and a count: 0 goes down by this many pixels, 1 is followed by this many pixels, 2 goes to the next column and 3 ends the frame.

**Palette.** 256 colours of three bytes, 0 to 63. Each level has its own at the start of its `.led` file.

## Open questions and notes

- For type 2 in a figure the sources differ. ModdingWiki says it has pixels and then ends the column. The code of realms-of-chaos-sdl only goes to the next column.
- realms-of-chaos-sdl gives names to the eight bytes at offset 4: two for the position, two for the size of the box in tiles, four for the box for hits. ModdingWiki doesn't know them.

## Sources

- Date: [RGB Classic Games](https://www.classicdosgames.com/game/Realms_of_Chaos.html)
- [Realms of Chaos Sprite Format](https://moddingwiki.shikadi.net/wiki/Realms_of_Chaos_Sprite_Format)
- [Background Tiles](https://moddingwiki.shikadi.net/wiki/Realms_of_Chaos_Tileset_Format)
- [Masked Tiles](https://moddingwiki.shikadi.net/wiki/Realms_of_Chaos_Masked_Tileset_Format)
- [notes on the files](https://github.com/musicman3569/realms-of-chaos-sdl/blob/9c1a2ec9c9c8630d550b99c5495d71cb90bedfbe/docs/notes.md)
- [`extract_gfx.py`](https://github.com/musicman3569/realms-of-chaos-sdl/blob/9c1a2ec9c9c8630d550b99c5495d71cb90bedfbe/tools/extract_gfx.py)
