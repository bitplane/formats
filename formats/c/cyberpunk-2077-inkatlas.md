---
id: cyberpunk-2077-inkatlas
name: "INKATLAS texture atlas (Cyberpunk 2077)"
also_known_as: ["inkTextureAtlas"]
kinds: ["texture"]
extensions: ["inkatlas"]
mime_types: []
platforms: ["Windows"]
developers: ["CD Projekt Red"]
first_released: "<=2020"
date_basis: "sourced limit: the year of the game"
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

# INKATLAS texture atlas (Cyberpunk 2077)

Lists of the small pictures in the menus and displays of Cyberpunk 2077. The pictures lie side by side in an [XBM texture](../c/cyberpunk-2077-xbm.md). The atlas gives the name and place of each one.

## How to recognise it

The file starts with `CR2W`. The word `inkTextureAtlas` is in the list of names near the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [WolvenKit](https://github.com/WolvenKit/WolvenKit) | shows and changes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [File formats](https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators-theory/files-and-what-they-do/file-formats), REDmodding wiki
- [`inkTextureAtlas.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/inkTextureAtlas.cs), [`inkTextureSlot.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/inkTextureSlot.cs) and [`inkTextureAtlasMapper.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/inkTextureAtlasMapper.cs), WolvenKit

## Samples

None recorded yet.

## Original software

- [Cyberpunk 2077 at Steam](https://store.steampowered.com/app/1091500/Cyberpunk_2077/), for Windows, for sale

It was not opened for this page.

## Related formats

- [XBM texture (Cyberpunk 2077)](../c/cyberpunk-2077-xbm.md): the pictures, and the container CR2W

## Technical specification

From WolvenKit's source code. The container is described with [XBM texture (Cyberpunk 2077)](../c/cyberpunk-2077-xbm.md). The object `inkTextureAtlas` has these properties, among others:

| Property | Contents |
|---|---|
| `slots` | three slots. Each has `texture`, the path of an XBM file, `parts` and `slices` |
| `textureResolution` | `UltraHD_3840_2160`, `FullHD_1920_1080` or `HD_1280_720` |
| `activeTexture` | which kind of texture is used |
| `isSingleTextureMode` | yes or no |

Each item of `parts` is one small picture:

| Property | Contents |
|---|---|
| `partName` | its name |
| `clippingRectInPixels` | its rectangle in pixels |
| `clippingRectInUVCoords` | the same as parts of the whole width and height, from 0 to 1 |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Cyberpunk_2077)
- [File formats](https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators-theory/files-and-what-they-do/file-formats)
- [`inkTextureAtlas.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/inkTextureAtlas.cs)
- [`inkTextureSlot.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/inkTextureSlot.cs)
- [`inkTextureAtlasMapper.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/inkTextureAtlasMapper.cs)
