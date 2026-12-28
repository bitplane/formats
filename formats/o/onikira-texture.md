---
id: onikira-texture
name: "Onikira: Demon Killer texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["res"]
mime_types: []
platforms: ["Windows"]
developers: ["Digital Furnace Games"]
first_released: "<=2015"
date_basis: "sourced limit: the release of the game, 27 August 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Onikira: Demon Killer texture

Textures of the game Onikira: Demon Killer. Each is a file with the name `texture.res` inside a small ZIP archive.

## How to recognise it

No signature. The file starts with the width and the height, 4 bytes each.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_ZIP_PK_RES.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_RES.java): the whole layout

## Samples

None recorded yet.

## Original software

- [Onikira - Demon Killer](https://store.steampowered.com/app/310850), Windows, at Steam, 2015
- [Onikira](https://archive.org/details/Onikira-2015), Windows, 2015, a disc image that also has a trainer, a program that changes the running game; not from the maker

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT5 blocks

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | | pixels |

The file doesn't say which kind of pixels it has. If its length is the width times the height times 4, plus 8, there are 4 bytes for each pixel: red, green, blue and opacity. Else they are DXT5 blocks.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date, maker: [the game at Steam](https://store.steampowered.com/app/310850)
- [Game Extractor, `Viewer_ZIP_PK_RES.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_RES.java)
