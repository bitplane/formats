---
id: city-of-heroes-texture
name: "City of Heroes TEXTURE"
also_known_as: ["TX2"]
kinds: ["texture"]
extensions: ["texture"]
mime_types: []
platforms: ["Windows"]
developers: ["Cryptic Studios"]
first_released: "<=2004"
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

# City of Heroes TEXTURE

Textures of the online game City of Heroes: a short header with a file name, and then a whole [DDS](../d/directdraw-surface.md) or JPEG file.

## How to recognise it

`TX2` is at offset 29, after a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.pigg` archives and shows the textures |
| [City-Icon](https://github.com/HixxyDubz/City-Icon) | makes such files from ordinary pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PIGG_TEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PIGG_TEXTURE.java)
- City-Icon: [`TextureConversionService.cs`](https://github.com/HixxyDubz/City-Icon/blob/04cf5c30d22b05c788c9ab99fe6f7f89767e7f78/Services/TextureConversionService.cs)

## Samples

None recorded yet.

## Original software

- [City of Heroes, Deluxe edition](https://archive.org/details/COHDELUXE), Cryptic Studios and NCsoft, February 2005, the European edition, for Windows
- [City of Heroes: Going Rogue, Complete Collection](https://archive.org/details/city-of-heroes-going-rogue-complete-collection), 2010, a DVD, for Windows

None of them was opened for this page.

## Related formats

- [Cryptic WTEX texture](../c/cryptic-wtex.md): textures of a later game of the same company

## Technical specification

Numbers are 4 bytes long, with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the header, with the name |
| 4 | 4 | length of the picture file |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 12 | 0 |
| 28 | 4 | a zero and `TX2` |
| 32 | | name of the picture, ended by a zero, such as `texture_library/...` with the ending `.dds` |
| | | the picture file |

The length of the header is 33 plus the length of the name. If the picture file starts with FF D8 it is a JPEG file, else a DDS file.

## Open questions and notes

- Game Extractor takes uncompressed DDS pictures always as blue, green, red, opacity.

## Sources

- Date: <https://en.wikipedia.org/wiki/City_of_Heroes>
- [`Viewer_PIGG_TEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PIGG_TEXTURE.java)
- [`TextureConversionService.cs`](https://github.com/HixxyDubz/City-Icon/blob/04cf5c30d22b05c788c9ab99fe6f7f89767e7f78/Services/TextureConversionService.cs)
