---
id: invisible-inc-texture
name: "Invisible, Inc. texture"
also_known_as: ["KWAD", "KLEI PKG2", "TEX1"]
kinds: ["texture"]
extensions: ["tex", "kwad"]
mime_types: []
platforms: ["Windows"]
developers: ["Klei Entertainment"]
first_released: "<=2015"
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

# Invisible, Inc. texture

Textures of the game Invisible, Inc. They lie in `.kwad` archives, packed with Deflate.

## How to recognise it

The archive starts with `KLEIPKG2`. In its list the textures have the kind `TEX1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.kwad` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_KWAD_KLEI_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_KWAD_KLEI_TEX.java) and [`Plugin_KWAD_KLEI`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_KWAD_KLEI.java)
- KWAD-Tool: [`kwad-tool.py`](https://github.com/x43x61x69/KWAD-Tool/blob/f91e40b6ab4a676e6d318038a72c1892f1a866e5/src/kwad-tool.py): the archive

## Samples

None recorded yet.

## Original software

- [Invisible, Inc.](https://www.klei.com/games/invisible-inc), the maker's page, with links to the shops
- [Invisible, Inc.](https://store.steampowered.com/app/243970/) on Steam, sold there

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

**Archive.** `KLEI`, `PKG2`, a length, the number 1 and the number of files. Then 16 bytes for each file: 0, the length, the place, and the kind (`BLOB`, `SRF1`, `TEX1` or `MDL1`). After the list come the names, each with a number, its length, the text without a zero at the end, and filling up to a multiple of 4 bytes.

**Texture.** At its place in the archive are 12 bytes that the reader skips, and then:

| Offset | Meaning |
|---|---|
| 0 | not known, 8 bytes |
| 8 | kind of pixels: 0 red, green, blue, opacity; 1 DXT5 |
| 12 | 1 |
| 16 | unpacked length |
| 20 | unpacked length, again |
| 24 | width |
| 28 | height |
| 32 | packed length |
| 36 | the pixels, one zlib stream |

## Open questions and notes

- KWAD-Tool agrees on the archive, but it takes a file with its first 12 bytes. The number in front of a name is the last field of the entry before for this tool.
- For the texture itself this rests on Game Extractor alone.

## Sources

- Date: <https://en.wikipedia.org/wiki/Invisible,_Inc.>
- [`Viewer_KWAD_KLEI_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_KWAD_KLEI_TEX.java)
- [`Plugin_KWAD_KLEI`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_KWAD_KLEI.java)
- [`kwad-tool.py`](https://github.com/x43x61x69/KWAD-Tool/blob/f91e40b6ab4a676e6d318038a72c1892f1a866e5/src/kwad-tool.py)
