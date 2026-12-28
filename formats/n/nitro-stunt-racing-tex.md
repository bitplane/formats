---
id: nitro-stunt-racing-tex
name: "Nitro Stunt Racing TEX texture"
also_known_as: ["XET"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["GameSeed"]
first_released: "<=2007"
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

# Nitro Stunt Racing TEX texture

Textures of the game Nitro Stunt Racing: a header of 52 bytes and DXT3 blocks.

## How to recognise it

The file starts with `XET` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TEX_XET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_XET.java)

## Samples

None recorded yet.

## Original software

- [Nitro Stunt Racing](https://archive.org/details/nitro-stunt-racing), Windows, image of the Polish disc, together with Offroad Racers

## Related formats

- [Grand Theft Auto Stories texture archive](../g/gta-stories-texture.md): another format that starts with these three letters, there in small letters

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `XET` and a zero |
| 4 | 4 | 590,081, not known |
| 8 | 4 | place of the path of the file, plus 4 |
| 12 | 8 | 128 and 2, not known |
| 20 | 4 | number of sizes; the width is 2 to the power of this number |
| 24 | 4 | how many times the height is halved: 0 for a square, 2 for a quarter of the width |
| 28 | 24 | not known |
| 52 | | the blocks, DXT3, the largest size first |

## Open questions and notes

- This rests on one reader.

## Sources

- Maker: [Wikipedia: Nitro Stunt Racing](https://en.wikipedia.org/wiki/Nitro_Stunt_Racing)
- Date: <https://en.wikipedia.org/wiki/Nitro_Stunt_Racing>
- [`Viewer_TEX_XET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_XET.java)
