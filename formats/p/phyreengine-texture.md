---
id: phyreengine-texture
name: "PhyreEngine texture (.phyre, .ryhp)"
also_known_as: ["PhyreEngine asset", "RYHP"]
kinds: ["raster", "texture"]
extensions: ["phyre", "ryhp"]
mime_types: []
platforms: ["Windows", "Nintendo Switch"]
developers: ["Sony Interactive Entertainment"]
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
needs: ["date", "samples", "documentation", "versions"]
---

# PhyreEngine texture (.phyre, .ryhp)

Textures of games made with PhyreEngine, the game engine that Sony gives to developers. The engine writes all its data, not only pictures, in one kind of file that describes its own contents: first a list of the types of objects, then the objects, then the raw data. A texture file has one object of the type `PTexture2D` and the pixels at the end.

## How to recognise it

The file starts with `RYHP` ("PHYR" backwards), and the next number is 84. The text `PTexture2D` before the end of the description shows that the file is a texture. At offset 12 stands the platform, such as `11XD` ("DX11" backwards) for Windows and `NXGL` for the Switch.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dds-phyre-tool](https://github.com/595554963github/dds-phyre-tool) | converts `.phyre` textures for Windows to DDS and back |
| [Picoripi](https://github.com/rashevskyv/Picoripi) | a translation tool that reads and changes the textures of Dragon Quest Builders for the Switch; its repository has files for Claude (`.claude`), and most commits are marked as written with it |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures of Unravel and The Legend of Heroes: Trails of Cold Steel III |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Final-Fantasy-XII-DB, "phyre-asset-files"](https://github.com/maybeLynd/Final-Fantasy-XII-DB/blob/569b73b97af108820d56ef5f2f00073c9f530208/FFXII%20TZA/PhyreEngine/phyre-asset-files.md): the whole layout, worked out from Final Fantasy XII: The Zodiac Age
- [dds-phyre-tool, `PhyrePlatformDX11.cpp`](https://github.com/595554963github/dds-phyre-tool/blob/f95ec1bd1c26ac95bd4eeca74c2b1ea05efa65ce/dds-phyre-tool/PhyrePlatformDX11.cpp): the Windows textures
- [Picoripi, `phyre.py`](https://github.com/rashevskyv/Picoripi/blob/876a342b86cb235ded98021d3f2d0cbe97c824d3/core/texture_formats/phyre.py): the Switch textures; written with AI help
- [Game Extractor, `Viewer_KIT_KIT_RYHP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_KIT_KIT_RYHP.java): the textures of Unravel
- [Game Extractor, `Viewer_PKG_7_PHYRE_RYHP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKG_7_PHYRE_RYHP.java): the textures of Trails of Cold Steel III

## Samples

None recorded yet.

## Original software

- [Trails of Cold Steel](https://archive.org/details/trails-of-cold-steel-ps3) (Falcom, 2013, PlayStation 3)
- [Dragon Quest Builders](https://archive.org/details/dragon-quest-builders-pcsb-00981-eur) (Square Enix, 2016, PlayStation Vita)

The engine itself was not found on archive.org.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

**Header (84 bytes):**

| Offset | Meaning |
|---|---|
| 0 | `RYHP` |
| 4 | 84, the length of the header |
| 8 | length of the description of the types |
| 12 | platform |
| 16 | number of lists of objects |
| 20 to 44 | lengths and numbers of the tables that repair pointers |
| 48 | number of user fixups |
| 52 | length of the user fixup data |
| 56 | length of all objects |
| 60, 64 | numbers of header classes and their children |
| 68 | physics engine: 0 or `TLLB` |
| 72 | length of the index buffer |
| 76 | length of the vertex buffer |
| 80 | largest length of a texture buffer |

**The parts after it:**

1. The description of the types ("namespace"). It starts with the number 0x01020304 and its length, and lists the classes and their members with names and places.
2. For each list of objects 36 bytes: number of the class (counted from 1), number of objects, lengths and further numbers.
3. The objects themselves.
4. The user fixup data. In a texture they hold two texts that end with a zero: `PTexture2D` and the name of the kind of pixels.
5. The tables that repair pointers.
6. The index buffer and the vertex buffer, empty in a texture.
7. The pixels, the full size first and then the smaller ones.

**The texture object** has the members `m_mipmapCount`, `m_maxMipLevel`, `m_textureFlags`, `m_width` and `m_height`. A careful program takes their places from the description. In files with one texture there is a shorter way that the simple readers take: the five numbers just before the text `PTexture2D` are the highest smaller size, the number of smaller sizes, the flags, the width and the height.

**From the name of the kind to the pixels:** 37 bytes follow the zero byte that ends the name in the Windows files.

**Kinds of pixels:** `DXT1`, `DXT3`, `DXT5`, `BC4`, `BC5`, `BC7`, `ARGB8`, `ARGB4444`, `RGBA16F`, `A8` and `L8`. The readers know no others.

One file can hold several textures. Then the user fixups, 12 bytes each, say which kind belongs to which texture.

## Open questions and notes

- The order of the rows differs. Game Extractor turns the pictures of Unravel upside down and Picoripi those of Dragon Quest Builders. For Trails of Cold Steel III Game Extractor doesn't turn them.
- `ARGB8`: Picoripi reads blue, green, red, opacity; Game Extractor reads red, green, blue, opacity for Unravel.
- The year in which the file kind first appeared wasn't found.

## Sources

- Date: no source
- <https://en.wikipedia.org/wiki/PhyreEngine>
- [Final-Fantasy-XII-DB, "phyre-asset-files"](https://github.com/maybeLynd/Final-Fantasy-XII-DB/blob/569b73b97af108820d56ef5f2f00073c9f530208/FFXII%20TZA/PhyreEngine/phyre-asset-files.md)
- [dds-phyre-tool, `PhyrePlatformDX11.cpp`](https://github.com/595554963github/dds-phyre-tool/blob/f95ec1bd1c26ac95bd4eeca74c2b1ea05efa65ce/dds-phyre-tool/PhyrePlatformDX11.cpp)
- [Picoripi, `phyre.py`](https://github.com/rashevskyv/Picoripi/blob/876a342b86cb235ded98021d3f2d0cbe97c824d3/core/texture_formats/phyre.py)
- [Game Extractor, `Viewer_KIT_KIT_RYHP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_KIT_KIT_RYHP.java)
- [Game Extractor, `Viewer_PKG_7_PHYRE_RYHP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKG_7_PHYRE_RYHP.java)
