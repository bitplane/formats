---
id: build-engine-palette
name: "Build engine palette (PALETTE.DAT, LOOKUP.DAT)"
also_known_as: ["DAT (Build Engine Palette)", "PALETTE.DAT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Ken Silverman"]
first_released: "<=1996"
date_basis: "sourced limit: the year of Duke Nukem 3D"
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

# Build engine palette (PALETTE.DAT, LOOKUP.DAT)

The colours for the pictures of games made with Ken Silverman's Build engine, such as Duke Nukem 3D. The pictures themselves are in [ART files](../a/art-duke-nukem-3d.md) and hold only colour numbers. `PALETTE.DAT` also has tables that make a colour darker or mix two colours. `LOOKUP.DAT` of Duke Nukem 3D gives sprites other colours, and holds the palettes for some full screens.

## How to recognise it

There is no signature. The names are fixed. A `PALETTE.DAT` with 32 shades has 74,498 bytes. The one of Duke Nukem 3D has 82,690: its last 8,192 bytes are left over from an older version with 64 shades and mean nothing.

## Versions and variants

- **Usual form**: the count of shade tables is written after the palette.
- **Old form**: no count, and the table for mixed colours has 32,640 bytes instead of 65,536. [JFBuild](https://github.com/jonof/jfbuild/blob/3aabf6352c08a1b0c1efa7c42b017f73840e0f19/src/engine.c) tells the two apart by the length of the file. From the old form it takes only the palette, and works out the tables again.

## What opens it

| Program | What it does |
|---|---|
| [JFBuild](https://github.com/jonof/jfbuild/blob/3aabf6352c08a1b0c1efa7c42b017f73840e0f19/src/engine.c) (C) | the engine, kept going by Jonathon Fowler; reads `PALETTE.DAT` in both forms |
| [JFDuke3D](https://github.com/jonof/jfduke3d/blob/1f319c7c1c4914c0595b00943fa2e3fa68c0c67b/src/premap.c) (C) | the game, kept going by the same person; reads `LOOKUP.DAT` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Notes on PALETTE.DAT](http://advsys.net/ken/palette.txt), by Ken Silverman, who made the engine
- [ModdingWiki: Duke Nukem 3D Palette Format](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_3D_Palette_Format): both files

## Samples

None recorded yet.

## Original software

- [Duke Nukem 3D, shareware version 1.1](https://archive.org/details/cdrom-duke-nukem-3d-shareware), 3D Realms, 1996, for DOS
- [Shadow Warrior, shareware version](https://archive.org/details/shadow-warrior-shareware), 1997, for DOS
- [Shadow Warrior, shareware version 1.2](https://archive.org/details/ayers-software-repair-shadow-warrior), 1997, for DOS

None of them was opened for this page.

## Related formats

- [ART (Duke Nukem 3D)](../a/art-duke-nukem-3d.md): the pictures that use these colours
- [HSI PAL (Image Alchemy)](../h/hsi-pal.md) and [Autodesk Animator palette (COL)](../a/animator-pro-col.md): palettes of paint programs

## Technical specification

Numbers are stored low byte first.

### PALETTE.DAT

| Size | What it is |
| --- | --- |
| 768 | 256 colours: red, green, blue, each 0 to 63 |
| 2 | count of shade tables, usually 32; 16 and 64 were used too |
| count x 256 | shade tables: for each colour, the number of the colour to show instead |
| 65,536 | table for mixed colours |

The first shade table is for full light. The last is often black. The table for mixed colours has 256 rows of 256 bytes: the first colour chooses the row, the second the place in it. The value is the colour that comes nearest to half of each.

### LOOKUP.DAT
One byte has the count of the tables. Each table has 257 bytes: the number of the palette in the game, then for each of the 256 colours the number of the colour that takes its place. The shade tables are then used for the new colour.

The rest of the file is palettes of 768 bytes, stored like the first one. JFDuke3D reads five: under water, slime, the title, the picture of 3D Realms, and the ending. In the first two it sets the last colour, number 255, to black.

## Open questions and notes

- To get values from 0 to 255, Ken Silverman says to multiply by 4. That gives at most 252.
- Still to find: which other games of the engine have a LOOKUP.DAT, and what it holds there

## Sources

- Date: the year of Duke Nukem 3D
- [Notes on PALETTE.DAT](http://advsys.net/ken/palette.txt)
- [ModdingWiki: Duke Nukem 3D Palette Format](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_3D_Palette_Format)
