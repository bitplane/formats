---
id: godot-texture
name: "Godot texture (STEX / CTEX)"
also_known_as: []
kinds: ["texture"]
extensions: ["stex", "ctex"]
mime_types: []
platforms: ["Godot Engine"]
developers: []
first_released: "2018"
date_basis: "sourced; 2018-01-29"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["godotBitmapsContainer"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Godot texture (STEX / CTEX)

The texture files that the game engine Godot makes when it imports a picture. They are for the engine's own use.

## How to recognise it

| Signature | Meaning | Source |
|---|---|---|
| `GDST` | Godot 3 | GDRE Tools |
| `GD3T`, `GDAT` | Godot 3, 3D textures and lists of textures | GDRE Tools |
| `GST2` | Godot 4 | GDRE Tools |
| `GSTL` | Godot 4, 3D textures and others | GDRE Tools |

Extension `.stex` or `.ctex`; Godot 4 uses `.ctex`.

## Versions and variants

See the table above.

## What opens it

| Program | What it does |
|---|---|
| [GDRE Tools](https://github.com/GDRETools/gdsdecomp) (C++) | loads textures of Godot 3 and 4 and saves them as pictures |
| PNGCrushCS (C#) | decodes the picture |
| [Godot](https://github.com/godotengine/godot) | the engine itself; reads and writes the files |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows `GST2` textures with DXT1, DXT3 and DXT5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Godot: CompressedTexture2D](https://docs.godotengine.org/en/stable/classes/class_compressedtexture2d.html)
- [GDRE Tools: `texture_loader_compat.cpp`](https://github.com/GDRETools/gdsdecomp/blob/master/compat/texture_loader_compat.cpp), source code
- [Godot 3, `texture.cpp`](https://github.com/godotengine/godot/blob/66d1ab04592088babd94f013bf2bbac1028e9911/scene/resources/texture.cpp): the engine's own reader of `GDST`
- [Godot 3, `image.h`](https://github.com/godotengine/godot/blob/66d1ab04592088babd94f013bf2bbac1028e9911/core/image.h): numbers of the pixel formats
- [Godot 4, `compressed_texture.cpp`](https://github.com/godotengine/godot/blob/1d0a6fe97e8e19781f4915dafa6f745f795ce73e/scene/resources/compressed_texture.cpp): the engine's own reader of `GST2`
- [Godot 4, `image.h`](https://github.com/godotengine/godot/blob/1d0a6fe97e8e19781f4915dafa6f745f795ce73e/core/io/image.h): numbers of the pixel formats
- [Game Extractor, `Viewer_GST2_GST2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GST2_GST2.java): `GST2` with DXT, in the game Buckshot Roulette

## Samples

None recorded yet.

## Original software

- [Godot](https://godotengine.org/), open source; writes the format

## Related formats

- [PNG](../p/png.md), [WebP](../w/webp.md): may be inside

## Technical specification

From the engine's own source. Numbers have the low byte first.

**`GDST`, Godot 3:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GDST` |
| 4 | 2 | width |
| 6 | 2 | the true width, if the texture was enlarged to a power of two; otherwise 0 |
| 8 | 2 | height |
| 10 | 2 | the true height, in the same way |
| 12 | 4 | flags for drawing |
| 16 | 4 | bits 0 to 19: pixel format; bit 20: PNG; bit 21: WebP; bit 22: may be loaded in parts; bit 23: smaller copies follow |
| 20 | | contents |

With PNG or WebP the contents start with the number of pictures (4 bytes). Each picture has its length (4 bytes) and then its data, the largest first. The data starts with `PNG ` or `WEBP`, 4 letters added by the engine, and then the real PNG or WebP file. Otherwise the contents are the bare pixels, with the smaller copies after them.

**`GST2`, Godot 4:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GST2` |
| 4 | 4 | version, 1 |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | flags; bit 23: smaller copies; bits 24, 26 and 27 ask the editor to look at how the texture is used |
| 20 | 4 | limit for the smaller copies |
| 24 | 12 | not used |
| 36 | 4 | contents: 0 bare pixels, 1 PNG, 2 WebP, 3 Basis Universal |
| 40 | 2 | width |
| 42 | 2 | height |
| 44 | 4 | number of smaller copies |
| 48 | 4 | pixel format |
| 52 | | contents |

PNG and WebP: the large picture and each smaller copy have their length (4 bytes) and then the data. PNG data still has the four letters `PNG ` in front; WebP data doesn't have extra letters any more. Basis Universal: one length and the data.

**Pixel formats:**

| Number | Format |
|---|---|
| 0, 1 | grey; grey with opacity, 8 bits each |
| 2, 3, 4, 5 | one to four channels of 8 bits: R, RG, RGB, RGBA |
| 6 | RGBA with 4 bits each |
| 7 | Godot 3: RGBA with 5, 5, 5 and 1 bits; Godot 4: RGB with 5, 6 and 5 bits |
| 8 to 11 | one to four channels of 32-bit floating point |
| 12 to 15 | one to four channels of 16-bit floating point |
| 16 | RGBE 9995 |
| 17, 18, 19 | DXT1, DXT3, DXT5 |
| 20, 21 | BC4, BC5 |
| 22, 23, 24 | BC7, BC6H with sign, BC6H without sign |

From 25 on the two lists differ:

| Godot 3 | Godot 4 | Format |
|---|---|---|
| 25, 26 | | PVRTC with 2 bits, without and with opacity |
| 27, 28 | | PVRTC with 4 bits, without and with opacity |
| 29 | 25 | ETC1 |
| 30, 31 | 26, 27 | ETC2 R11, without and with sign |
| 32, 33 | 28, 29 | ETC2 RG11, without and with sign |
| 34, 35, 36 | 30, 31, 32 | ETC2 RGB8, RGBA8, RGB8A1 |
| | 33, 34 | ETC2 RGBA8 and DXT5 for normal maps, with red and green kept in other channels |
| | 35, 36 | ASTC 4 × 4, normal and HDR |
| | 37, 38 | ASTC 8 × 8, normal and HDR |
| | 39 to 42 | one to four channels of 16 bits |
| | 43 to 46 | the same as whole numbers for shaders |
| | 47, 48 | ASTC 6 × 6, normal and HDR |

## Open questions and notes

- The layout of the 3D textures and lists of textures (`GD3T`, `GDAT`, `GSTL`) is not described here.

## Sources

- Date: <https://godotengine.org/article/godot-3-0-released/>, the first version with this kind of texture
- <https://github.com/GDRETools/gdsdecomp/blob/master/compat/texture_loader_compat.cpp>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/GodotTexture`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/GodotTexture)
- [Godot: CompressedTexture2D](https://docs.godotengine.org/en/stable/classes/class_compressedtexture2d.html)
- [Godot 3, `texture.cpp`](https://github.com/godotengine/godot/blob/66d1ab04592088babd94f013bf2bbac1028e9911/scene/resources/texture.cpp)
- [Godot 3, `image.h`](https://github.com/godotengine/godot/blob/66d1ab04592088babd94f013bf2bbac1028e9911/core/image.h)
- [Godot 4, `compressed_texture.cpp`](https://github.com/godotengine/godot/blob/1d0a6fe97e8e19781f4915dafa6f745f795ce73e/scene/resources/compressed_texture.cpp)
- [Godot 4, `image.h`](https://github.com/godotengine/godot/blob/1d0a6fe97e8e19781f4915dafa6f745f795ce73e/core/io/image.h)
- [Game Extractor, `Viewer_GST2_GST2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GST2_GST2.java)
