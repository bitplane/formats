---
id: allods-online-texture
name: "Allods Online texture"
also_known_as: []
kinds: ["texture"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Allods Team"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Allods Online texture

Textures of the online game Allods Online. A file is one zlib stream with the picture in several sizes. It doesn't say how large the picture is; that is in another file of the game.

## How to recognise it

The file name ends in `(Texture).bin`, or in `(UITexture).bin` for parts of the user interface. The first byte is `x`, the usual start of a zlib stream.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |
| [allods-resource-exporter](https://github.com/enoly/allods-resource-exporter) | takes textures out of version 1.1.02.0 of the game, with the right size from the game's data |
| [allods-data-viewer](https://github.com/DarkyAndSparky/allods-data-viewer) | reads the sizes of a texture file and writes DDS or PNG files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BIN_AllodsOnline_Texture`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_AllodsOnline_Texture.java) and [`Viewer_BIN_AllodsOnline_UITexture`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_AllodsOnline_UITexture.java)
- allods-resource-exporter: [`textures.py`](https://github.com/enoly/allods-resource-exporter/blob/9348eedcdf5a89b38d95381cdf5d586fb38db949/src/allods_exporter/textures.py)
- allods-data-viewer: [`texture.rs`](https://github.com/DarkyAndSparky/allods-data-viewer/blob/022d0621bf3a063131f4e61aa911d172c31b9c63/crates/core/src/texture.rs)

## Samples

- [`5125_ElfFemaleLowpoly.(Texture).7z`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/5125_ElfFemaleLowpoly.%28Texture%29.7z) (139,174 bytes), from a [topic of the XeNTaX forum](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Allods%20Online_8438.md) about the game

## Original software

- [Allods Online RU on Steam](https://store.steampowered.com/app/381640/), Windows. Not checked that today's version has this format.

## Related formats

None known.

## Technical specification

After unpacking, the file is a chain of pieces up to its end. Numbers are 4 bytes long, with the low byte first.

| Size | Meaning |
|---|---|
| 4 | number of the size: 0 for the largest picture, 1 for half of it in each direction, and so on |
| 4 | length of the pixels |
| | pixels: DXT1, DXT3 or DXT5 |

The exporter for version 1.1.02.0 takes the rest from the game's database. There the entry of a texture has the kind of pixels at offset 32 (0 DXT1, 1 DXT3, 2 DXT5) and width, height and number of sizes at 52, 56 and 60. The exporter turns the picture upside down, because the bottom row comes first.

## Open questions and notes

- Game Extractor has no access to that database, so it guesses. It looks for the smallest number that isn't 0 and takes the size from the count of pieces; for the user interface it looks at the length and at some file names.
- The two other repositories have files with instructions for AI tools, so parts of them may be written with such tools.

## Sources

- Date: <https://en.wikipedia.org/wiki/Allods_Online>
- [`Viewer_BIN_AllodsOnline_Texture`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_AllodsOnline_Texture.java)
- [`Viewer_BIN_AllodsOnline_UITexture`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_AllodsOnline_UITexture.java)
- [`textures.py`](https://github.com/enoly/allods-resource-exporter/blob/9348eedcdf5a89b38d95381cdf5d586fb38db949/src/allods_exporter/textures.py)
- [`texture.rs`](https://github.com/DarkyAndSparky/allods-data-viewer/blob/022d0621bf3a063131f4e61aa911d172c31b9c63/crates/core/src/texture.rs)
- Developer: [Wikipedia, "Allods Online"](https://en.wikipedia.org/wiki/Allods_Online)
