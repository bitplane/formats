---
id: unreal-engine-texture2d
name: "Unreal Engine Texture2D"
also_known_as: []
kinds: ["texture"]
extensions: ["uasset", "texture2d", "tfc"]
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

- [Game Extractor, `Viewer_UCAS_TEXTURE2D.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UCAS_TEXTURE2D.java): a picture from a `.ucas` archive
- [UEViewer, `UnTexture3.cpp`](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Unreal/UnrealMaterial/UnTexture3.cpp): how a texture finds its `.tfc` file

## Samples

- [dexvert samples: ueTexture2D](https://sembiance.com/fileFormatSamples/image/ueTexture2D/)

## Original software

None recorded yet.

## Related formats

- [Unreal texture](../u/unreal-texture.md): packages of pictures for the first Unreal Engine
- [DDS](../d/directdraw-surface.md): also keeps DXT pictures

## Technical specification

From Game Extractor's source for Unreal Engine 4. The `.uasset` file has lists of names and objects. The object `Texture2D` has the kind of pixel as a name, such as `PF_DXT1` or `PF_B8G8R8A8`, the width and height, and the picture in several sizes. The larger sizes can be in other files with the same name, `.uexp` and `.ubulk`.

Newer games keep these objects in `.ucas` archives, without the usual start of a package. In one game, Sapphire Safari, Game Extractor finds the picture like this: the number at 48 (4 bytes, the low byte first) leads to the data. After some fields that it only skips come the width, the height, an unknown number and the length of a name, 4 bytes each. The name is the kind of pixel, ended by a zero. After 12 more bytes come the pixels.

Games made with Unreal Engine 3 can keep the larger sizes in `.tfc` files. These hold only pixels, packed in blocks, without width, height or kind. The texture in the package names its `.tfc` file; on Android the file name can have an addition such as `_DXT`. Game Extractor can show them only by guessing: if the length fits a square of DXT5 or DXT1 blocks, it takes that.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Gears_of_War_(video_game)>
- [Game Extractor: `Viewer_UE4_Texture2D_7.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UE4_Texture2D_7.java)
- <https://en.wikipedia.org/wiki/Unreal_Engine>
- <https://github.com/gildor2/UEViewer>
- [Game Extractor, `Viewer_UCAS_TEXTURE2D.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UCAS_TEXTURE2D.java)
- [Game Extractor, `Viewer_TFC_TFCTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TFC_TFCTEX.java)
