---
id: sith-engine-mat
name: "Sith engine texture (MAT)"
also_known_as: []
kinds: ["texture"]
extensions: ["mat"]
mime_types: []
platforms: ["Windows"]
developers: ["LucasArts"]
first_released: "1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sithEngineTexture"]
opened_by: "open tool"
status: researched
needs: []
---

# Sith engine texture (MAT)

Textures of the Sith engine, used in the game Star Wars Jedi Knight: Dark Forces II of 1997. They are the surfaces of its 3D objects.

## How to recognise it

Begins `4D 41 54 20 32 00 00 00` (`MAT 2`), says TrID.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| gameextractor | reads the files, but in grey, because the colours are in another file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor's reader for `.mat`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GOB_GOB_2_MAT_MAT.java)
- [Wikipedia: Jedi Knight: Dark Forces II](https://en.wikipedia.org/wiki/Star_Wars_Jedi_Knight:_Dark_Forces_II)

## Samples

- [dexvert samples: sithEngineTexture](https://sembiance.com/fileFormatSamples/image/sithEngineTexture/)

## Original software

- [Jedi Knight, demo with one level](https://archive.org/details/star-wars-jedi-knight-dark-forces-ii-one-level-demo-cd-rom_202107), Windows 95, September 1997. The textures are inside its packed files, such as `RES1DEMO.GOB`
- [Star Wars Jedi Knight: Dark Forces II](https://archive.org/details/Star_Wars_Jedi_Knight_Dark_Forces_II_USA), Windows, the full game

## Related formats

- [Sith engine BM](../s/sith-engine-bm.md): the plain bitmaps of the same engine

## Technical specification

Low byte first. A `.mat` file starts with the signature, a type and the number of pictures, given twice. The number of bits for each pixel is at 24. More fields follow, most of them not known, then the width, the height and the number of smaller copies. Each pixel is one byte that points into a palette. The palette is in a separate `.cmp` file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars_Jedi_Knight:_Dark_Forces_II>
- [Game Extractor: `Viewer_GOB_GOB_2_MAT_MAT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GOB_GOB_2_MAT_MAT.java)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
