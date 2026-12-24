---
id: sith-engine-font
name: "Sith engine font (SFT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sft"]
mime_types: []
platforms: ["Windows"]
developers: ["LucasArts"]
first_released: "1997"
date_basis: "sourced limit: the year of the game Jedi Knight"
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

# Sith engine font (SFT)

Fonts of the Sith engine, used in the game Star Wars Jedi Knight: Dark Forces II. All letters stand side by side in one [BM picture](../s/sith-engine-bm.md), and a table says where each one begins.

## How to recognise it

`53 46 4E 54 0A 00 00 00` (`SFNT` and the number 10)

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenJKDF2](https://github.com/shinyquagsire23/OpenJKDF2) (C) | a free rewrite of the game engine; draws text with them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenJKDF2: `stdFont.c`](https://github.com/shinyquagsire23/OpenJKDF2/blob/11bc28af8353baa160cbf2947700b4ab552a2af1/src/General/stdFont.c) and [`types.h`](https://github.com/shinyquagsire23/OpenJKDF2/blob/11bc28af8353baa160cbf2947700b4ab552a2af1/src/types.h), source of a reader

## Samples

The files are part of the game.

## Original software

None recorded yet.

## Related formats

- [Sith engine bitmap (BM)](../s/sith-engine-bm.md): the picture inside
- [Sith engine texture (MAT)](../s/sith-engine-mat.md): textures of the same engine

## Technical specification

From the source of OpenJKDF2. Numbers have the low byte first.

**Header**, 40 bytes. Each number has 4 bytes.

| Offset | Meaning |
|---|---|
| 0 | `SFNT` |
| 4 | version: 10 |
| 8 | space added after each letter |
| 12 | width of a space |
| 16 | the character shown for missing ones |
| 20 | number of character ranges |
| 24 | four numbers with unknown use |

**Ranges.** Each has the first and the last character, 2 bytes each. Then come two numbers of 4 bytes for every character in the range: its x position in the picture, and its width.

**Picture.** A whole [BM file](../s/sith-engine-bm.md). The letters have its full height.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Star Wars Jedi Knight: Dark Forces II](https://en.wikipedia.org/wiki/Star_Wars_Jedi_Knight:_Dark_Forces_II)
- [OpenJKDF2: `stdFont.c`](https://github.com/shinyquagsire23/OpenJKDF2/blob/11bc28af8353baa160cbf2947700b4ab552a2af1/src/General/stdFont.c)
- [`types.h`](https://github.com/shinyquagsire23/OpenJKDF2/blob/11bc28af8353baa160cbf2947700b4ab552a2af1/src/types.h)
