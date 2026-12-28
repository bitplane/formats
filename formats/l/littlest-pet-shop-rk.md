---
id: littlest-pet-shop-rk
name: "Gameloft model (RK)"
also_known_as: ["RKFORMAT", "Littlest Pet Shop model"]
kinds: ["3D model or scene"]
extensions: ["rk", "anim"]
mime_types: []
platforms: ["Android"]
developers: ["Gameloft"]
first_released: "<=2012"
date_basis: "sourced limit: the date of the Android game Littlest Pet Shop 1.0.0"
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

# Gameloft model (RK)

Models of mobile games by Gameloft, among them My Little Pony, Ice Age Adventures and a game about the toys Littlest Pet Shop for Android. The game for Windows uses another format, [Littlest Pet Shop model (FPM)](../l/littlest-pet-shop-fpm.md).

## How to recognise it

The file begins with `RKFORMAT`. Models and animations both have this mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| luna-kit, rk-blender | a library in Python for the files of the game My Little Pony, and an add-on for Blender by the same author; read models and animations |
| fmt_rk.py | plug-in for the model viewer Noesis, by Durik256 |
| RKModel.pde | shows models and animations in Processing |
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- luna-kit: [`rk.py`](https://github.com/ego-lay-atman-bay/luna-kit/blob/e6d3e04cf66d1b76c595ce128900e1a5b921a914/luna_kit/model/rk.py) for models, [`anim.py`](https://github.com/ego-lay-atman-bay/luna-kit/blob/e6d3e04cf66d1b76c595ce128900e1a5b921a914/luna_kit/model/anim.py) for animations
- [`fmt_rk.py`](https://github.com/ego-lay-atman-bay/noesis-rk-plugin/blob/e4ada69c630baac7e5edb6926f1230d7482b1a9d/fmt_rk.py), the plug-in for Noesis with changes by the author of luna-kit
- [`RKModel.pde`](https://github.com/g-l-i-t-c-h-o-r-s-e/RKModel.pde/blob/73099ee352ae2611187059dcc99fd425b94d10fc/RKModel.pde)
- Game Extractor: [Viewer_OBB_2_RK_RKFORMAT.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_OBB_2_RK_RKFORMAT.java)

## Samples

None recorded yet.

## Original software

- [Littlest Pet Shop](https://archive.org/details/lpsAPK) (Gameloft, Android)
- [Littlest Pet Shop 1.0.0](https://archive.org/details/littlestpetshopapklatam) (November 2012, Android)
- [Littlest Pet Shop, data packs](https://archive.org/details/littlest-pet-shop-gameloft-droid06-cdn) (Android): from the maker's download server
- [My Little Pony, game data](https://archive.org/details/mlp-gameloft-game-data) (Android and others): the `.ark` archives of many versions
- [My Little Pony: Magic Princess](https://archive.org/details/my-little-pony-magic-princess-windows-store) (2014, Windows)
- [Ice Age Adventures 1.3.0.10](https://archive.org/details/ice_age_adventures_v1.3.0.10) (January 2015, Windows Phone)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `RKFORMAT` |
| 8 | 4 | 5, taken for a version |
| 12 | 4 | 1 in models, 2 in animations |
| 16 | 64 | name |

**Model.** At offset 80 stands a table with 24 entries of 16 bytes. An entry has the kind of data, the position, the number of elements and the length in bytes (4 bytes each). An entry with the kind 0 is empty.

| Kind | Contents |
|---|---|
| 1 | parts, 16 bytes each: number of triangles, first index, number of the material, not known |
| 2 | names of the materials, 320 bytes each; the name ends with a zero byte |
| 3 | corner points |
| 4 | indices, three for a triangle; 2 or 4 bytes each |
| 7 | bones, 140 bytes each: parent, number, number of children (4 bytes each), a 4 × 4 matrix, a name of 64 bytes |
| 13 | layout of the corner points, 4 bytes for each value: what it is (2 bytes), its offset within the corner point, one more number |
| 16 | names of the parts, 64 bytes each |
| 17 | weights, 12 bytes for each corner point: four numbers of bones (1 byte each) and four weights (2 bytes each, 65,535 for 1) |

A corner point begins with the position, 3 floating-point numbers. Its length is the length of the data divided by the number of points. Two kinds of texture coordinates are known from the layout: 1026 are two floating-point numbers, 1030 two whole numbers of 2 bytes, where 65,535 stands for 2.

A material is described in a text file of its own (`.rkm`) with lines such as `DiffuseTexture=…`. The textures are PVR or PNG files.

**Animation (`.anim`).** From offset 80: number of bones, number of frames, kind of the values. Then for each frame and each bone a position and a rotation as a quaternion. In the usual kind 4 this takes 11 bytes: the position as three whole numbers of 2 bytes, which are divided by about 32, w of the quaternion in 2 bytes (32,767 for 1), and x, y and z in one byte each (127 for 1). A text file in CSV form with the same name lists the parts of the animation: name, first frame, last frame, frames per second.

## Open questions and notes

- The readers for My Little Pony agree with one another; their authors know each other's work, though. Game Extractor found only the points and triangles. It takes corner points of 28 bytes with a normal after the position.

## Sources

- [Viewer_OBB_2_RK_RKFORMAT.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_OBB_2_RK_RKFORMAT.java)
- Date: [archive.org](https://archive.org/details/littlestpetshopapklatam) gives 22 November 2012 for Littlest Pet Shop 1.0.0
