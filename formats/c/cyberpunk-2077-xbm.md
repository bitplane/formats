---
id: cyberpunk-2077-xbm
name: "XBM texture (Cyberpunk 2077)"
also_known_as: ["CR2W", "CBitmapTexture"]
kinds: ["texture"]
extensions: ["xbm"]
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

# XBM texture (Cyberpunk 2077)

Textures of the game Cyberpunk 2077. They have nothing to do with the [X bitmap](../x/xbm.md), which has the same ending. The file is in CR2W, the general file form of the game, in which every object has named and typed properties. The pixels lie in a buffer at the end and are built as in a [DDS file](../d/directdraw-surface.md).

## How to recognise it

The file starts with `CR2W`. The word `CBitmapTexture` is in the list of names near the start. Other files of the game also begin with `CR2W`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [WolvenKit](https://github.com/WolvenKit/WolvenKit) | changes the textures to DDS, PNG and others, and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Textures: .xbm files](https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators-theory/files-and-what-they-do/file-formats/materials/textures-.xbm-files), REDmodding wiki
- [`CR2WReader.File.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Archive/IO/CR2WReader.File.cs), [`CR2WReader.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Archive/IO/CR2WReader.cs) and [`CR2WHeaderStructs.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Archive/CR2W/CR2WHeaderStructs.cs), WolvenKit: the container
- [`CBitmapTexture.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/CBitmapTexture.cs), [`rendRenderTextureBlobHeader.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/rendRenderTextureBlobHeader.cs) and [`RedImage.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.Common/RED4/RedImage.cs), WolvenKit: the texture

## Samples

None recorded yet.

## Original software

- [Cyberpunk 2077 at Steam](https://store.steampowered.com/app/1091500/Cyberpunk_2077/), for Windows, for sale

It was not opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md)

## Technical specification

From WolvenKit's source code. All numbers are little-endian.

**Header**, 40 bytes: `CR2W`, version (4 bytes, 163 to 195), flags (4), date and time (8), build (4), end of the objects (4), end of the buffers (4), CRC-32 (4), number of chunks (4).

Ten entries of 12 bytes follow, one for each table: place (4), number of items (4), CRC-32 (4). Places are counted from the start of the file, those of texts from the start of table 1.

| Table | Item | Contents |
|---|---|---|
| 1 | bytes | texts with a zero byte at the end |
| 2 | 8 | names: place in the texts (4), a number made from the name (4) |
| 3 | 8 | other files: place of the path in the texts (4), class (2), flags (2) |
| 4 | 16 | properties |
| 5 | 24 | objects: class as a number in table 2 (2), flags (2), parent (4), length (4), place (4), template (4), CRC-32 (4) |
| 6 | 24 | buffers: flags (4), number (4), place (4), length in the file (4), length unpacked (4), CRC-32 (4) |
| 7 | 16 | files inside this one |
| 8 to 10 | | not used |

**Object.** One byte of 0, then its properties: name (2 bytes, a number in table 2), type (2, the same), length of the value + 4 (4), the value. A name of number 0 ends the list. An enumeration is stored as the name of its value. A value that points to an object or a buffer is the number of the object or buffer + 1.

**Texture.** The object `CBitmapTexture` has the properties `width`, `height`, `depth`, `setup` and `renderTextureResource`. Properties that have their usual value can be left out.

`setup` has `rawFormat` and `compression`, which together give the pixel format, and `isGamma`, `hasMipchain`, `isStreamable` and `group`, among others. Values of `rawFormat` are `TRF_TrueColor`, `TRF_DeepColor`, `TRF_Grayscale`, `TRF_HDRFloat`, `TRF_HDRHalf`, `TRF_HDRFloatGrayscale`, `TRF_Grayscale_Font`, `TRF_R8G8` and `TRF_R32UI`. Values of `compression` begin with `TCM_`, such as `TCM_None`, `TCM_DXTNoAlpha`, `TCM_DXTAlpha`, `TCM_Normalmap`, `TCM_QualityR`, `TCM_QualityRG` and `TCM_QualityColor`.

`renderTextureResource` leads to the object `rendRenderTextureBlobPC`. Its header has:

| Property | Contents |
|---|---|
| `sizeInfo` | width, height, depth |
| `textureInfo` | `type` (2D, cube, array or 3D), `textureDataSize`, `sliceSize`, `dataAlignment`, `sliceCount`, `mipCount` |
| `mipMapInfo` | for each size: `rowPitch`, `slicePitch`, and its `offset` and `size` in the pixels |

The pixels are in a buffer: for each slice all sizes, the largest first.

**Buffers** can be packed. They then start with `KARK`, the length unpacked (4 bytes), and data for Oodle's Kraken method.

## Open questions and notes

- A list of file endings gives the same ending for textures of The Witcher 3: Wild Hunt, an earlier game of the same maker. This was not checked.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Cyberpunk_2077)
- [Textures: .xbm files](https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators-theory/files-and-what-they-do/file-formats/materials/textures-.xbm-files)
- [`CR2WReader.File.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Archive/IO/CR2WReader.File.cs)
- [`CR2WReader.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Archive/IO/CR2WReader.cs)
- [`CR2WHeaderStructs.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Archive/CR2W/CR2WHeaderStructs.cs)
- [`CBitmapTexture.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/CBitmapTexture.cs)
- [`rendRenderTextureBlobHeader.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.RED4/Types/Classes/rendRenderTextureBlobHeader.cs)
- [`RedImage.cs`](https://github.com/WolvenKit/WolvenKit/blob/b2e7289541ae1cd9d6ba6ccad3a943e6c50ff860/WolvenKit.Common/RED4/RedImage.cs)
