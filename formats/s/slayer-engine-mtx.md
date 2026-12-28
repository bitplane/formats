---
id: slayer-engine-mtx
name: "Slayer engine textures (MTX)"
also_known_as: ["MULTITEX"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["mtx"]
mime_types: []
platforms: ["Windows", "PlayStation 2"]
developers: ["The Collective"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Slayer engine textures (MTX)

A file with the textures of a level or a figure in Indiana Jones and the Emperor's Tomb. The textures have names and are plain or DXT.

## How to recognise it

The file starts with `MULTITEX`.

## Versions and variants

The number at 0x20 is the size of a table entry. 120 and 128 are known from the game for Windows. Game Extractor also knows 80. The kinds 10 and 11 of its viewer are those of the PlayStation 2.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Template and scripts of a forum member](https://reshax.com/topic/211-slayer-engine-indiana-jones-and-the-emperors-tomb-pc-msh-and-mtx-files/)
- Game Extractor: [table](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MTX_MULTITEX.java) and [pictures](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MTX_MULTITEX_MTXTEX.java)

## Samples

None recorded yet.

## Original software

- [Indiana Jones and the Emperor's Tomb, demo](https://archive.org/details/cgcd-152) (LucasArts, 2003, Windows): `IndianaJones/indyetdemo.exe` on the disc of Computer Games, July 2003
- [Indiana Jones and the Emperor's Tomb](https://archive.org/details/indiana-jones-and-the-emperors-tomb-usa-disc-1) (2003, Windows): the first disc

None of them was opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): describes DXT

## Technical specification

Numbers have the low byte first and 4 bytes, unless said otherwise.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `MULTITEX` |
| 0x08 | 12 | two numbers of 2 bytes and two of 4, not known |
| 0x14 | 4 | number of textures |
| 0x18 | 4 | size of the table |
| 0x1C | 4 | not known |
| 0x20 | 4 | size of an entry |
| 0x24 | | table |

**Entry.** Offsets for the three sizes:

| 80 | 120 | 128 | Size | Meaning |
|---|---|---|---|---|
| 0x0C | 0x10 | 0x18 | 32 or 64 | name, ended by a byte 0. 32 bytes in an entry of 80 |
| 0x2C | 0x50 | 0x58 | 4 | width |
| 0x30 | 0x54 | 0x5C | 4 | height |
| 0x3C | 0x64 | 0x6C | 4 | number of sizes of the picture |
| 0x44 | 0x6C | 0x74 | 4 | kind: 0 plain with 4 bytes for a pixel, 1 DXT1, 3 DXT3, 5 DXT5 |
| 0x48 | 0x70 | 0x78 | 4 | offset of the data from the start of the file |
| 0x4C | 0x74 | 0x7C | 4 | size of the data |

The rest isn't known.

**Data.** The picture and its smaller copies follow each other, the largest first. In front of each stands its size in bytes (4).

**Kinds 10 and 11** have 256 colours. The palette comes first, 4 bytes for a colour in the order red, green, blue, opacity. Its order is the one in which the PlayStation 2 keeps palettes, and full opacity is 128. One byte for each pixel follows. In kind 11 the pixels are in the mixed order of that console.

## Open questions and notes

- The 64 bytes of the name are two parts for Game Extractor: a description of 32 bytes, then the name. The template of the forum reads one name at the start.
- Game Extractor expects no size in front of the data when there is only one picture. The template always reads it.
- For kinds 10 and 11, Game Extractor alone is the source.

## Sources

- Date: <https://en.wikipedia.org/wiki/Indiana_Jones_and_the_Emperor%27s_Tomb>
- [Template and scripts of a forum member](https://reshax.com/topic/211-slayer-engine-indiana-jones-and-the-emperors-tomb-pc-msh-and-mtx-files/)
- [table](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MTX_MULTITEX.java)
- [pictures](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MTX_MULTITEX_MTXTEX.java)
- <https://en.wikipedia.org/wiki/Indiana_Jones_and_the_Emperor's_Tomb>: maker
