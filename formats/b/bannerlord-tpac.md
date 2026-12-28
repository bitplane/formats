---
id: bannerlord-tpac
name: "Bannerlord asset package"
also_known_as: ["TPAC", "Taleworlds package"]
kinds: ["document, catalogue or container", "texture", "3D model or scene"]
extensions: ["tpac"]
mime_types: []
platforms: ["Windows"]
developers: ["TaleWorlds Entertainment"]
first_released: ""
date_basis: "no source"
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

# Bannerlord asset package

The package with textures, models and other parts of the game Mount & Blade II: Bannerlord. It replaced the BRF files of the earlier game Warband.

## How to recognise it

The letters `TPAC` at the start, then a 32-bit version number, 1 or 2.

## Versions and variants

| Version | Game version |
|---|---|
| 1 | 1.0.0 to 1.4.2 |
| 2 | since 1.4.3 |

## What opens it

| Program | What it does |
|---|---|
| [TpacTool](https://github.com/szszss/TpacTool) | an open program for Windows (C#); shows and exports what is inside |

## Documentation

- [TpacTool, `AssetPackage.cs`](https://github.com/szszss/TpacTool/blob/b56b77ad273ba67192b1594dbb2eeca8c542b3b7/TpacTool.Lib/Package/AssetPackage.cs): the package
- [TpacTool, `Texture.cs`](https://github.com/szszss/TpacTool/blob/b56b77ad273ba67192b1594dbb2eeca8c542b3b7/TpacTool.Lib/Texture/Texture.cs): the facts about a texture
- [TpacTool, `TextureFormat.cs`](https://github.com/szszss/TpacTool/blob/b56b77ad273ba67192b1594dbb2eeca8c542b3b7/TpacTool.Lib/Texture/TextureFormat.cs): the list of pixel formats

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

After the version come a 16-byte identifier, the number of parts, the place of the data and four unused bytes. Then each part is listed with its kind, its identifier, its name and the places of its data. Since version 2 a part also has its own version number.

A texture has a width, a height, the number of sizes and a pixel format such as DXT1, DXT5, BC4, BC5, BC6H, BC7 or plain colours.

## Open questions and notes

The game came out on 25 October 2022, after a time of early versions. The author of TpacTool says that the format came during the test of the multiplayer part. No year is given there.

## Sources

- Date: no source
- [TpacTool, `README.md`](https://github.com/szszss/TpacTool/blob/b56b77ad273ba67192b1594dbb2eeca8c542b3b7/README.md)
- <https://en.wikipedia.org/wiki/Mount_%26_Blade_II:_Bannerlord>
- [TpacTool, `AssetPackage.cs`](https://github.com/szszss/TpacTool/blob/b56b77ad273ba67192b1594dbb2eeca8c542b3b7/TpacTool.Lib/Package/AssetPackage.cs)
- [TpacTool, `Texture.cs`](https://github.com/szszss/TpacTool/blob/b56b77ad273ba67192b1594dbb2eeca8c542b3b7/TpacTool.Lib/Texture/Texture.cs)
- [TpacTool, `TextureFormat.cs`](https://github.com/szszss/TpacTool/blob/b56b77ad273ba67192b1594dbb2eeca8c542b3b7/TpacTool.Lib/Texture/TextureFormat.cs)
