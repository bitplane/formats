---
id: unity-texture2d
name: "Unity Texture2D"
also_known_as: ["Unity texture"]
kinds: ["texture"]
extensions: ["assets", "resS", "bundle"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "Android", "iOS"]
developers: ["Unity Technologies"]
first_released: "<=2005"
date_basis: "sourced limit: the first version of Unity"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Unity Texture2D

Pictures in finished games made with Unity, a widely used set of tools for games. A texture isn't a file of its own but an object in a Unity file. Large pixel data are often in a second file with the ending `.resS`.

## How to recognise it

A Unity file lists its objects with numbers for their kinds. The kind of a flat texture is 28.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files of many Unity versions and shows the common kinds of pixels |
| [AssetStudio](https://github.com/Perfare/AssetStudio) | shows and saves textures of Unity 3.4 to 2022.1; no longer developed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_Unity3D_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_Unity3D_TEX.java) and [`Plugin_ASSETS_15`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ASSETS_15.java)
- AssetStudio: [`Texture2D.cs`](https://github.com/Perfare/AssetStudio/blob/d158e864b556b5970709c2a52e47944d53aa98a2/AssetStudio/Classes/Texture2D.cs)
- AssetStudio: [`Texture2DConverter.cs`](https://github.com/Perfare/AssetStudio/blob/d158e864b556b5970709c2a52e47944d53aa98a2/AssetStudioUtility/Texture2DConverter.cs), how the kinds of pixels are read
- Unity: [TextureFormat](https://docs.unity3d.com/ScriptReference/TextureFormat.html), what the names of the kinds mean

## Samples

- Test files of UnityPy: [`atlas_test`](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/tests/samples/atlas_test), [`banner_1`](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/tests/samples/banner_1) and [`xinzexi_2_n_tex`](https://github.com/K0lb3/UnityPy/blob/5ede011be3a9e2613085690995ff529ff2a96e9f/tests/samples/xinzexi_2_n_tex)

## Original software

- [Unity engine collection](https://archive.org/details/unity-engine-collection): installers of the Unity editor
- [Unity 2019.4.1f1](https://archive.org/details/unity-setup-64), Windows, the installer of the editor (1,569,790,152 bytes)

## Related formats

None known.

## Technical specification

From AssetStudio. The object starts with its name. Then come, depending on the version of Unity:

| Field | Size | Unity versions |
|---|---|---|
| kind to use where this one is not possible | 4 | from 2017.3 |
| smaller for such systems, yes or no | 1 | from 2017.3 |
| opacity not needed, yes or no | 1 | from 2020.2 |
| filling to a multiple of 4 | | from 2017.3 |
| width, height | 4 each | all |
| length of the picture | 4 | all |
| sizes left out | 4 | from 2020.1 |
| kind of pixels | 4 | all |
| smaller sizes, yes or no | 1 | before 5.2 |
| number of sizes | 4 | from 5.2 |
| readable by programs | 1 | from 2.6 |
| already processed | 1 | from 2020.1 |
| ignores the quality setting | 1 | from 2019.3 |
| reading allowed | 1 | 3.0 to 5.4 |
| sizes loaded when needed | 1 | from 2018.2 |
| filling to a multiple of 4 | | all |
| order for loading the sizes | 4 | from 2018.2 |
| number of pictures | 4 | all |
| dimensions | 4 | all |
| filter, sharpness, shift, edges | 16, or 24 from 2017 | all |
| kind of light map | 4 | from 3.0 |
| colour space | 4 | from 3.5 |
| data for one system | length and data, filled up to 4 | from 2020.2 |
| length of the pixels here | 4 | all |

If the last length is 0, the place of the pixels in another file follows from version 5.3 on: place (4 bytes, 8 from 2020.1), length (4), and the name of the file.

**Kinds of pixels:**

| Kind | Pixels |
|---|---|
| 1 | opacity only, 8 bits |
| 2, 13 | 16 bits, 4 for each of opacity, red, green, blue, in this order or with opacity last |
| 3, 4, 5, 14 | 8 bits per channel: RGB, RGBA, ARGB, BGRA |
| 6, 23 | floating-point numbers of 32 bits: ARGB, RGB |
| 7 | 16 bits: 5 red, 6 green, 5 blue |
| 8 | 8 bits per channel: BGR |
| 9, 62, 63 | 16 bits red; 8 bits each red and green; 8 bits red |
| 10, 11, 12 | DXT1, DXT3, DXT5 |
| 15 to 20 | floating-point numbers: red; red and green; all four; with 16 bits, then the same with 32 |
| 21, 22 | YUY2; 9 bits each and a shared exponent |
| 24, 25, 26, 27 | BC6H, BC7, BC4, BC5 |
| 28, 29 | DXT1 and DXT5, packed again with Crunch |
| 30 to 33 | PVRTC |
| 34, 45 to 47 | ETC, ETC2 |
| 35, 36 | ATC |
| 41 to 44 | EAC |
| 48 to 59 | ASTC with blocks from 4 × 4 to 12 × 12 |
| 60, 61 | ETC for the Nintendo 3DS |
| 64, 65 | ETC and ETC2, packed again with Crunch |
| 66 to 71 | ASTC with a wide range of brightness |
| 72, 73, 74 | 16 bits each: red and green; three; all four |

The bottom row comes first; both programs turn the picture over. On the Xbox 360 the two bytes of each 16-bit value have changed places in some kinds.

## Open questions and notes

- Unity's version of Crunch isn't the same as the original since version 2017.3. AssetStudio has code for both.
- Game Extractor remarks that its reading of the kinds 13, 17 and 47 may not be right.

## Sources

- Date: <https://en.wikipedia.org/wiki/Unity_%28game_engine%29>
- [`Viewer_Unity3D_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_Unity3D_TEX.java)
- [`Plugin_ASSETS_15`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ASSETS_15.java)
- [`Texture2D.cs`](https://github.com/Perfare/AssetStudio/blob/d158e864b556b5970709c2a52e47944d53aa98a2/AssetStudio/Classes/Texture2D.cs)
- [`Texture2DConverter.cs`](https://github.com/Perfare/AssetStudio/blob/d158e864b556b5970709c2a52e47944d53aa98a2/AssetStudioUtility/Texture2DConverter.cs)
- [TextureFormat](https://docs.unity3d.com/ScriptReference/TextureFormat.html)
