---
id: metro-4a-texture
name: "4A Engine texture (Metro 512, 1024 and 2048)"
also_known_as: ["Metro 2033 texture"]
kinds: ["raster", "texture"]
extensions: ["512", "1024", "2048", "512c", "1024c", "2048c"]
mime_types: []
platforms: ["Windows"]
developers: ["4A Games"]
first_released: "<=2010"
date_basis: "sourced limit: the release of Metro 2033, 16 March 2010"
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

# 4A Engine texture (Metro 512, 1024 and 2048)

Textures of the Metro games on the 4A Engine: Metro 2033, its Redux version, Last Light and Exodus. The ending of the file is the size of the picture, and the file has no header. What is inside depends on the game.

## How to recognise it

Only by the ending and the length. In Metro 2033 the length is one of the six in the table below.

## Versions and variants

| Files | Pixels |
|---|---|
| `.512`, `.1024`, `.2048` in Metro 2033 and the Redux games | DXT1 or DXT5 blocks |
| `.512c`, `.1024c`, `.2048c` | the same, packed further with [Crunch](../c/crn-crunch.md) |
| `.512`, `.1024`, `.2048` in Metro Exodus | BC7 blocks, packed with LZ4 |

## What opens it

| Program | What it does |
|---|---|
| [MetroEX](https://github.com/ShokerStlk/MetroEX) | opens and writes the textures of Metro Exodus |
| [MetroEX Studio](https://github.com/GayEncounter/MetroEx-v0.6) | a later version for more of the games; it also reads the older kinds |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows those of Metro 2033 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MetroEX, `MetroTexture.cpp`](https://github.com/ShokerStlk/MetroEX/blob/91addcbad58bfb100079da11fe6288234f838227/src/metro/MetroTexture.cpp): the BC7 kind, reading and writing
- [MetroEX Studio, `MetroTexture.cpp`](https://github.com/GayEncounter/MetroEx-v0.6/blob/ac3d847ee3f73c4ce27dbdb643bd36d7ada4ce32/src/metro/MetroTexture.cpp): all three kinds
- [Game Extractor, `Viewer_VFS0_512.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VFS0_512.java): the lengths in Metro 2033

## Samples

None recorded yet.

## Original software

- [Metro 2033, demo](https://archive.org/details/metro_2033_demo), Windows, July 2010
- [Metro 2033 Redux](https://store.steampowered.com/app/286690), Windows, at Steam, 2014
- [Metro: Last Light Redux](https://store.steampowered.com/app/287390), Windows, at Steam, 2014
- [Metro Exodus](https://store.steampowered.com/app/412020), Windows, at Steam
- [Metro: Last Light](https://archive.org/details/Metro_Last_Light_Germany), Windows, German disc

None of them was opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT and BC7 blocks

## Technical specification

The picture is square. Its side is the number in the ending, and there is no header. A `.512` file has 10 levels, from 512 × 512 down to 1 × 1, the largest first. The two larger kinds have only one level. The three files of one texture together make a full set of levels.

| Ending | Length with DXT1 | Length with DXT5 |
|---|---|---|
| 512 | 174,776 | 349,552 |
| 1024 | 524,288 | 1,048,576 |
| 2048 | 2,097,152 | 4,194,304 |

DXT1 or DXT5 is known only from the length.

In Metro Exodus the unpacked data has the same lengths as DXT5, but it is BC7. The file is that data packed as LZ4, also without a header.

Cube maps and some other pictures are kept as [DDS](../d/directdraw-surface.md) files.

## Open questions and notes

- The game also has a file with a list of all textures and their kinds. It isn't described here.

## Sources

- Date, maker: [Wikipedia: Metro 2033](https://en.wikipedia.org/wiki/Metro_2033_%28video_game%29)
- [MetroEX, `MetroTexture.cpp`](https://github.com/ShokerStlk/MetroEX/blob/91addcbad58bfb100079da11fe6288234f838227/src/metro/MetroTexture.cpp)
- [MetroEX Studio, `MetroTexture.cpp`](https://github.com/GayEncounter/MetroEx-v0.6/blob/ac3d847ee3f73c4ce27dbdb643bd36d7ada4ce32/src/metro/MetroTexture.cpp)
- [Game Extractor, `Viewer_VFS0_512.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VFS0_512.java)
