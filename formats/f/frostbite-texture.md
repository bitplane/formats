---
id: frostbite-texture
name: "Frostbite texture"
also_known_as: []
kinds: ["texture"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["DICE", "Electronic Arts"]
first_released: "<=2021"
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

# Frostbite texture

Textures of the Frostbite engine, used in Battlefield, FIFA and many other games of Electronic Arts. The game's data has a header of about 128 bytes for each texture; the pixels are in another entry, which the header names by a number of 16 bytes.

## How to recognise it

There is no signature. The entry is known by its kind in the game's lists.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens `.fifamod` files with changes for FIFA 22 and 23 and shows the textures in them |
| [Frosty Toolsuite](https://github.com/CadeEvs/FrostyToolsuite) | reads and writes the textures of many games with this engine |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_FIFAMOD_FIFATOOL_FIFATEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FIFAMOD_FIFATOOL_FIFATEX.java) and [`Plugin_FIFAMOD_FIFATOOL`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_FIFAMOD_FIFATOOL.java)
- Frosty Toolsuite: [`Texture.cs`](https://github.com/CadeEvs/FrostyToolsuite/blob/85832449b4e81ded383d4e033634f604a090b6ba/FrostySdk/Resources/Texture.cs)

## Samples

None recorded yet.

## Original software

- [Battlefield 3, French](https://archive.org/details/battlefield-3-limited-edition-french): 2011, images of the two discs
- [Battlefield 4 on Steam](https://store.steampowered.com/app/1238860/): 2013, sold for Windows
- [Battlefield 1 on Steam](https://store.steampowered.com/app/1238840/): 2016, sold for Windows

Which games have exactly this form of the header was not looked up.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4, 4 | where the first two sizes start |
| 8 | 4 | shape: 0 flat, 1 cube, 2 with depth, 3 list of flat pictures, 4 list of lines, 5 line, 6 list of cubes |
| 12 | 4 | kind of pixels |
| 16 | 4 | not known; only in some games, among them Mass Effect: Andromeda and FIFA 18 and later |
| | 2 | flags |
| | 2 | width |
| | 2 | height |
| | 2 | depth |
| | 2 | number of layers |
| | 1 | number of sizes |
| | 1 | first size |
| | 16 | number of the entry with the pixels |
| | 60 | length of each size, 15 × 4 bytes |
| | 4 | length of all pixels |
| | | in some games, 4 to 16 unknown bytes |
| | 4 | checksum of the name |
| | 16 | group of the texture, a text |

In Need for Speed Rivals the start is different: an unknown number, shape, kind of pixels, another unknown number, and the flags only after the number of layers. A few games have 4 more bytes before or after the group.

The kind of pixels is a number whose meaning changes from game to game. For FIFA 22 and 23, Game Extractor has: 54 and 55 DXT1, 60 DXT3, 61 DXT5, 62 BC4, 63 BC5, 66 and 67 BC7.

## Open questions and notes

- In a `.fifamod` file 8 more bytes with details about the packing come before this header.

## Sources

- Date: <https://en.wikipedia.org/wiki/FIFA_22>
- [`Viewer_FIFAMOD_FIFATOOL_FIFATEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FIFAMOD_FIFATOOL_FIFATEX.java)
- [`Plugin_FIFAMOD_FIFATOOL`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_FIFAMOD_FIFATOOL.java)
- [`Texture.cs`](https://github.com/CadeEvs/FrostyToolsuite/blob/85832449b4e81ded383d4e033634f604a090b6ba/FrostySdk/Resources/Texture.cs)
