---
id: unreal-engine-texture2d
name: "Unreal Engine Texture2D"
also_known_as: []
kinds: ["texture"]
extensions: ["uasset", "texture2d"]
mime_types: []
platforms: []
developers: ["Epic Games"]
first_released: "~2006"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ueTexture2D"]
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Unreal Engine Texture2D

One picture for walls, objects or menus in a game made with Unreal Engine 3 or 4, tools for making games by Epic Games.

## How to recognise it

`.uasset` is used for everything in Unreal Engine 4, not only pictures. The name `Texture2D` is inside the file. `.texture2d` is the extension that Game Extractor gives to pictures it takes out.

The files are Unreal packages, which begin with `C1 83 2A 9E`.

## Versions and variants

| Engine | First games | Source |
|---|---|---|
| Unreal Engine 3 | end of 2006 | [Wikipedia](https://en.wikipedia.org/wiki/Unreal_Engine) |
| Unreal Engine 4 | April 2014 | [Wikipedia](https://en.wikipedia.org/wiki/Unreal_Engine) |

Game Extractor has one reader for Unreal Engine 3 and separate ones for versions 4 to 7 of the Unreal Engine 4 files.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | decodes DXT, BC4, BC5, BC7 and plain pixels |
| [UE Viewer](https://www.gildor.org/en/projects/umodel) (C++) | shows pictures from Unreal Engine 1 to 4 and saves them as [TGA](../t/tga.md) or [DDS](../d/directdraw-surface.md) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Epic on the bytes in the file.

## Samples

- [dexvert samples: ueTexture2D](https://sembiance.com/fileFormatSamples/image/ueTexture2D/)

## Original software

None recorded yet.

## Related formats

- [Unreal texture](../u/unreal-texture.md): packages of pictures for the first Unreal Engine
- [DDS](../d/directdraw-surface.md): also keeps DXT pictures

## Technical specification

From Game Extractor's source for Unreal Engine 4. The `.uasset` file has lists of names and objects. The object `Texture2D` has the kind of pixel as a name, such as `PF_DXT1` or `PF_B8G8R8A8`, the width and height, and the picture in several sizes. The larger sizes can be in other files with the same name, `.uexp` and `.ubulk`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Gears_of_War_(video_game)>
- [Game Extractor: `Viewer_UE4_Texture2D_7.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_UE4_Texture2D_7.java)
- <https://en.wikipedia.org/wiki/Unreal_Engine>
- <https://github.com/gildor2/UEViewer>
