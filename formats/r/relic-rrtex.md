---
id: relic-rrtex
name: "Relic RRTEX texture"
also_known_as: []
kinds: ["texture"]
extensions: ["rrtex"]
mime_types: []
platforms: ["Windows"]
developers: ["Relic Entertainment"]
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

# Relic RRTEX texture

Textures of the game Age of Empires IV. The file uses the block structure "Relic Chunky", and each size of the picture is packed on its own with zlib.

## How to recognise it

The file starts with `Relic Chunky`. Somewhere in it are the blocks `DATATMAN` and `DATATDAT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |
| [AOEMods.Essence](https://github.com/aoemods/AOEMods.Essence) | turns the textures into ordinary pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_RRTEX_RELIC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RRTEX_RELIC.java)
- AOEMods.Essence: [`RRTexReader.cs`](https://github.com/aoemods/AOEMods.Essence/blob/2bb952f292ac9c2a1a1c84019d97b406018f7938/AOEMods.Essence/Chunky/RRTex/RRTexReader.cs)

## Samples

None recorded yet.

## Original software

- [Age of Empires IV Beta](https://archive.org/details/age-of-empires-iv-beta) (Windows, September 2021)
- [Age of Empires IV](https://store.steampowered.com/app/1466860/) at Steam (Windows, 2021)

## Related formats

- [Relic RGT and RSH](../r/relic-rgt-rsh.md): older textures of the same company

## Technical specification

Numbers are 4 bytes long, with the low byte first. After the 12 letters come 12 more bytes, then the blocks.

| Offset in the block | Meaning |
|---|---|
| 0 | `DATA` for a block with data, `FOLD` for one that holds other blocks |
| 4 | name of the block, 4 letters |
| 8 | version |
| 12 | length of the data |
| 16 | length of a text that comes next |

**`TMAN`** describes the picture:

| Size | Meaning |
|---|---|
| 4 | not known; 5 in the files that Game Extractor describes, and the layout changes from 6 on |
| 4 | width |
| 4 | height |
| 4, 4 | not known (1 and 2) |
| 4 | kind of pixels |
| 4 | see the notes below |
| 4 | see the notes below |
| 4 each | for each size of the picture: number of pieces |
| 8 each | for each piece: length unpacked, length packed |

**`TDAT`** has 4 bytes and then the pieces. The smallest picture comes first and the largest last. A piece whose two lengths are equal is plain; the others are packed with zlib. The pieces of one size are put together after unpacking. The first 16 bytes of the result are a header: number of the size, width, height, and a number that is the length for one reader and a count of pixels for the other. The pixels follow.

| Kind | Pixels |
|---|---|
| 2 | one channel (only in AOEMods.Essence) |
| 18, 19 | DXT1 |
| 22, 23 | DXT5 |
| 28, 29 | BC7 |

## Open questions and notes

- The readers disagree about the two numbers after the kind of pixels. AOEMods.Essence reads the number of sizes first and then an unknown number (1 or 2), with an extra 4 bytes when it is 2 and 5 extra bytes when the version is 6 or higher. Game Extractor takes the first as unknown and the second as the number of sizes.
- For BC7, Game Extractor swaps red and blue. AOEMods.Essence doesn't, but for normal maps it takes red from the opacity.

## Sources

- Date: <https://en.wikipedia.org/wiki/Age_of_Empires_IV>
- [`Viewer_RRTEX_RELIC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RRTEX_RELIC.java)
- [`RRTexReader.cs`](https://github.com/aoemods/AOEMods.Essence/blob/2bb952f292ac9c2a1a1c84019d97b406018f7938/AOEMods.Essence/Chunky/RRTex/RRTexReader.cs)
