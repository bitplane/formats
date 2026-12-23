---
id: unreal-texture
name: "Unreal texture (UTX)"
also_known_as: []
kinds: ["texture"]
extensions: ["utx"]
mime_types: []
platforms: []
developers: ["Epic Games"]
first_released: "1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Unreal texture (UTX)

Packages of pictures for walls and objects in Unreal, a game from 1998, and in others made with the same engine. One file has many pictures on the same theme.

## How to recognise it

Begins with `C1 83 2A 9E`. All Unreal packages do, also those with sounds (`.uax`), music (`.umx`) and levels (`.unr`). The extension for pictures is `.utx`.

## Versions and variants

The packages have a version number that grew with the engine. UE Viewer reads those of Unreal Engine 1 to 4.

## What opens it

| Program | What it does |
|---|---|
| [UE Viewer](https://www.gildor.org/en/projects/umodel), also called umodel (C++) | shows pictures and saves them as [TGA](../t/tga.md) or [DDS](../d/directdraw-surface.md) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Unreal packages](https://www.zx.net.nz/mirror/unreal.epicgames.com/Packages.htm), Tim Sweeney, Epic, 21 July 1999 (a copy): what packages are for
- [Unreal Wiki: package file format](https://wiki.beyondunreal.com/Legacy:Package_File_Format). The site does not allow automatic visits, so the link was not checked.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Unreal Engine Texture2D](../u/unreal-engine-texture2d.md): pictures for later versions of the engine

## Technical specification

From UE Viewer's source. A package has lists of names, of objects that it needs, and of objects in it. A picture is an object of the kind `Texture`, with the kind of pixel, the width and height, and the picture in several sizes. The kinds include 256 colours with a palette in another object, 16, 24 and 32 bits, grey, DXT1, DXT3 and DXT5. Not all of them were used in the first games.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Unreal_(1998_video_game)>
- <https://www.gildor.org/en/projects/umodel>
- <https://www.zx.net.nz/mirror/unreal.epicgames.com/Packages.htm>
- <https://raw.githubusercontent.com/gildor2/UEViewer/master/Unreal/UnrealMaterial/UnMaterial2.h>
- <https://raw.githubusercontent.com/gildor2/UEViewer/master/Unreal/UnCore.h>
