---
id: dokapon-spranm
name: "SPRANM sprite animation (Dokapon! Sword of Fury)"
also_known_as: []
kinds: ["animation"]
extensions: ["spranm"]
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

# SPRANM sprite animation (Dokapon! Sword of Fury)

The animations of characters, menus and effects in the PC game Dokapon! Sword of Fury. A frame is built from rectangles of one large picture, each placed and scaled by itself.

## How to recognise it

Begins with the text `Sequence`, filled with zeros to 20 bytes. A packed file begins with the text `LZ77`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Dokapon! Sword of Fury Modding Tools](https://github.com/DiNaSoR/dokaponsof) (Windows) | plays the animation and exports it as GIF or PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dokapon tools, animation format](https://dinasor.github.io/dokaponsof/docs/technical/spranm-format.html). No second description was found. The project was partly written with an AI helper
- [Dokapon tools, compression](https://dinasor.github.io/dokaponsof/docs/technical/lz77-compression.html)

## Samples

None recorded yet.

## Original software

- [Dokapon! Sword of Fury at Steam](https://store.steampowered.com/app/3077020/DOKAPON_Sword_of_Fury/), Sting, January 2025, for Windows, for sale

## Related formats

- [TEX texture (Sting Entertainment)](../s/sting-tex.md): the texture inside, and the packing
- [MPD cell map (Dokapon! Sword of Fury)](../d/dokapon-mpd.md): the maps of the game

## Technical specification

Numbers have 4 bytes, low byte first. The file is a chain of blocks, each beginning on a multiple of 8. A block begins with its name (20 bytes, filled with zeros), its size with this head, and mostly the number of entries.

| Block | Entries |
|---|---|
| `Sequence` | the frames in order. 20 bytes: number of the group, how many ticks it stays, flags, two unknown numbers |
| `Sprite` | the rectangles on the screen. 32 bytes: number of the part, not known, number of the texture, x, y, scale across, scale down, not known. The last four are floating point |
| `SpriteGp` | the groups: first how many rectangles each has, then the numbers of the rectangles of all groups |
| `TextureParts` | no number of entries. It holds the blocks `Texture`, `Parts` and `Anime` |
| `ConvertInfo` | about the making of the file. Not worked out |

`Texture` is the block of [TEX texture (Sting Entertainment)](../s/sting-tex.md). `Parts` has the rectangles in the picture, 32 bytes each, as eight floating point numbers: x and y to add when it is placed, width, height, and the left, top, right and bottom edge as a part of the picture from 0 to 1.

The x and y of a rectangle on the screen are its bottom right corner. Its left edge is x − width × scale + the x of the part. The top edge follows in the same way.

Some files have no picture inside. They have a block `PartsColor`, and the game gives them the picture.

## Open questions and notes

- What `Anime` does isn't known.

## Sources

- Date: the game came out for Windows in January 2025, [Wikipedia](https://en.wikipedia.org/wiki/Dokapon%21_Sword_of_Fury)
- [Dokapon tools, animation format](https://dinasor.github.io/dokaponsof/docs/technical/spranm-format.html)
- [Dokapon tools, compression](https://dinasor.github.io/dokaponsof/docs/technical/lz77-compression.html)
