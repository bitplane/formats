---
id: heroes-and-generals-mesh
name: "Heroes & Generals mesh (BIN)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Reto-Moto"]
first_released: "<=2016"
date_basis: "sourced limit: the year of the game's release"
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

# Heroes & Generals mesh (BIN)

Meshes of the online shooter Heroes & Generals. The ending `.bin` says nothing; the game uses it for its files in general.

## How to recognise it

The file is a zlib stream. Unpacked, it begins with the numbers 1 (2 bytes) and 3 (4 bytes), low byte first, and three times the floating-point number 1.0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_BIN_HeroesAndGenerals.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_HeroesAndGenerals.java)

## Samples

None recorded yet.

## Original software

- [Heroes & Generals, the last version from Steam](https://archive.org/details/heroes-generals.-7z), Windows, 5.2 GB
- [Heroes & Generals "Zhukov"](https://archive.org/details/heroes-and-generals-live-zhukov.-7z), called an early prototype by the uploader

None of them was opened for this page.

## Related formats

None known.

## Technical specification

After unpacking, numbers have the low byte first.

The head of 18 bytes is followed by the number of parts (4 bytes). Each part has:

1. three lengths in bytes (4 bytes each): corner points, indices, and a block of unknown contents;
2. the corner points, the indices and the unknown block;
3. bytes per corner point (2 bytes) and bytes per index, 2 or 4 (2 bytes);
4. 12 floating-point numbers;
5. the length of the name with its zero byte (1 byte) and the name;
6. the number 0 (4 bytes).

A corner point begins with its position, 3 floating-point numbers. Three indices make a triangle.

## Open questions and notes

- The sizes stand behind the data they describe, so a reader has to skip forward first.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/"Heroes_%26_Generals">
- [Viewer_BIN_HeroesAndGenerals.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_HeroesAndGenerals.java)
