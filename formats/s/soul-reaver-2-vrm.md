---
id: soul-reaver-2-vrm
name: "Soul Reaver 2 texture file (.vrm)"
also_known_as: ["VRM"]
kinds: ["raster", "texture"]
extensions: ["vrm"]
mime_types: []
platforms: ["Windows", "PlayStation 2"]
developers: ["Crystal Dynamics"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Soul Reaver 2 texture file (.vrm)

Collections of textures of Crystal Dynamics' games Legacy of Kain: Soul Reaver 2 (2001) and Legacy of Kain: Defiance (2003). Each file belongs to a model or a place in the game. The files for Windows and for PlayStation 2 have different layouts. Files with the same ending from Gex 3 are something else: see [Crystal Dynamics PlayStation texture file (.crm, .vrm)](../c/crystal-dynamics-psx-textures.md).

## How to recognise it

There is no signature. The first 2 bytes are the number of textures. ModelEx tells the two forms apart by the 8 bytes at offset 16: they are 0 in the Windows files only.

## Versions and variants

| Form | Header | Pixels |
|---|---|---|
| Windows | 32 bytes | plain 32-bit colours, DXT1 or DXT5 |
| PlayStation 2 | 16 bytes | 256 colours with a palette, or plain 16-bit or 32-bit colours |

## What opens it

| Program | What it does |
|---|---|
| [ModelEx](https://github.com/TheSerioliOfNosgoth/ModelEx) | shows the games' models with their textures |
| [Only Skin Deep](https://github.com/TheSerioliOfNosgoth/OnlySkinDeep-Official) | an older program by the same people that shows and exports only the textures |
| [io_scene_xrm](https://github.com/Dodylectable/io_scene_xrm) | an add-on for Blender that loads the models with the Windows textures, also those of the remaster of Defiance |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the Windows files and shows the DXT1 and DXT5 textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModelEx, `SoulReaver2PCVRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaver2PCVRMTextureFile.cs): the Windows files
- [ModelEx, `SoulReaver2PS2VRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaver2PS2VRMTextureFile.cs): the PlayStation 2 files
- [ModelEx, `VRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/VRMTextureFile.cs): how the two are told apart
- [ModelEx, `PS2ImageData.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/PS2/PS2ImageData.cs): the order of the pixels on the PlayStation 2
- [io_scene_xrm, `lok_drm.py`](https://github.com/Dodylectable/io_scene_xrm/blob/e579dda1562239dac8a3de3a6229911c3289cd28/data_format_parsers/lok_drm.py): the Windows files, by other authors
- [LOK-NoesisPlugins, `fmt_loksr2_pc_v1.py`](https://github.com/TheSerioliOfNosgoth/LOK-NoesisPlugins/blob/9991fe829f544a52062c21fd20fb4b958c7d37d1/fmt_loksr2_pc_v1.py): a Noesis script by an author of ModelEx
- [Game Extractor, `Plugin_VRM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_VRM.java) and [`Viewer_VRM_VRMTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VRM_VRMTEX.java): the Windows files

## Samples

None recorded yet.

## Original software

- [Legacy of Kain: Soul Reaver 2](https://archive.org/details/soul-reaver-2_202509), Windows, 2001, disc image
- [Legacy of Kain: Defiance](https://archive.org/details/legacy-of-kain-defiance-pc), Windows, 2003, two disc images

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The number of textures is a 2-byte number at offset 0. The rest of the header isn't known.

**Windows:** the textures follow each other from offset 32. Each has 16 bytes before its data:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the texture; the models name it by this number |
| 2 | 2 | kind: 3 = plain, 5 = DXT1, 9 = DXT5 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | length of the data, without these 16 bytes |
| 12 | 4 | number of smaller sizes after the full one |

A plain pixel is blue, green, red, opacity.

**PlayStation 2:** the textures follow each other from offset 16. Each has a header of 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | meaning not known |
| 2 | 1 | for plain pixels: 0 = 16 bits, 17 = 32 bits |
| 3 | 1 | kind: 0 = plain colours, 2 = 256 colours with a palette |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | meaning not known |
| 12 | 1 | number of smaller sizes |
| 13 | 19 | meaning not known |

Then come the pieces: first the palette, if there is one, then the picture in full size and its smaller sizes, each half as wide and half as high as the one before. A piece starts with 16 bytes, of which the first 2 give the length of its data in units of 16 bytes.

A palette of 512 bytes has 16-bit colours, one of 1,024 bytes 32-bit colours. A 16-bit colour has red in bits 0 to 4, green in 5 to 9, blue in 10 to 14 and opacity in bit 15. A 32-bit colour is red, green, blue, opacity. In each group of 32 colours the second and the third 8 have changed places.

The pixels with a palette are stored in the block order of the PlayStation 2 if the picture is at least 16 pixels wide. Plain colours are in normal order. The top row comes first.

## Open questions and notes

- In a palette with 32-bit colours ModelEx makes every opacity except 0 solid, and with 16-bit colours it doesn't use the opacity. For plain pixels it takes the opacity as it is.
- ModelEx takes the height before the width in the Windows files; its authors' own Noesis script, io_scene_xrm and Game Extractor take the width first, as above. For square textures it makes no difference.

## Sources

- <https://en.wikipedia.org/wiki/Soul_Reaver_2>
- <https://en.wikipedia.org/wiki/Legacy_of_Kain:_Defiance>
- [ModelEx, `SoulReaver2PCVRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaver2PCVRMTextureFile.cs)
- [ModelEx, `SoulReaver2PS2VRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaver2PS2VRMTextureFile.cs)
- [ModelEx, `VRMTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/VRMTextureFile.cs)
- [ModelEx, `PS2ImageData.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/PS2/PS2ImageData.cs)
