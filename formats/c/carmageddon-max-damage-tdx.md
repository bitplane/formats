---
id: carmageddon-max-damage-tdx
name: "Carmageddon: Max Damage TDX texture"
also_known_as: []
kinds: ["texture"]
extensions: ["tdx"]
mime_types: []
platforms: ["Windows"]
developers: ["Stainless Games"]
first_released: "<=2016"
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

# Carmageddon: Max Damage TDX texture

Textures of the game Carmageddon: Max Damage: a header of 16 bytes and the pixels.

## How to recognise it

The letters `DXT1`, `DXT5` or `ATI2` are at offset 12.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.zad` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ZIP_PK_ZAD_TDX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_ZAD_TDX.java)

## Samples

None recorded yet.

## Original software

- [Carmageddon: Max Damage](https://archive.org/details/carmageddon-max-damage), 2016, version 1.0.0.9902d from the shop GOG, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not known |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 6 | not known |
| 12 | 4 | kind of pixels: `DXT1`, `DXT5` or `ATI2` |
| 16 | | the pixels |

With another kind, the reader takes the pixels as red, green, blue and opacity if the file is long enough for that.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Carmageddon:_Max_Damage>
- [`Viewer_ZIP_PK_ZAD_TDX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_ZAD_TDX.java)
