---
id: nif
name: "NIF (NetImmerse and Gamebryo)"
also_known_as: ["NetImmerse File Format", "Gamebryo File Format", "Gamebyro NIF"]
kinds: ["3D model or scene", "texture", "animation"]
extensions: ["nif", "kf", "kfa", "nifcache", "nft", "item", "cat", "bto", "btr", "rdt", "nif_wii"]
mime_types: []
platforms: ["Windows", "Xbox 360", "PlayStation 3", "Wii"]
developers: ["Numerical Design Limited", "Emergent Game Technologies", "Gamebase"]
first_released: "<=1997"
date_basis: "sourced limit: the first release of the engine, then called NetImmerse"
registry_ids:
  just_solve: "NIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# NIF (NetImmerse and Gamebryo)

NIF is the scene file of the NetImmerse engine, which has been called Gamebryo since 2003. It holds a tree of nodes with models, materials, skeletons, animations, particles and often the textures too. Many games by different makers use it, among them Morrowind, Oblivion, Skyrim and Fallout 3, Civilization IV and Divinity II. The engine saved the state of its own objects, so the layout changed with nearly every release of the engine, and some makers added block types of their own.

## How to recognise it

The file starts with a line of text, ended by the byte `0A`. Older versions say `NetImmerse File Format`, versions from 10.1.0.0 on say `Gamebryo File Format`. The version number follows in the same line, as in `NetImmerse File Format, Version 4.0.0.2`. From version 3.1.0.1 on, the same version stands behind the line as a 4-byte number, `02 00 00 04` for 4.0.0.2.

## Versions and variants

The version number decides about almost every field. These are some of the versions that games are known to use, from the list in the NifTools description:

| Version | Games |
|---|---|
| 2.3 and 3.x | Dark Age of Camelot and other early games |
| 4.0.0.2 | Morrowind |
| 20.0.0.4, 20.0.0.5 | Civilization IV, Oblivion |
| 20.2.0.7 | Fallout 3, Skyrim, Fallout 4, Fallout 76 |
| 20.3.0.9 | Divinity II and others |
| 20.6.5.0 | Epic Mickey |
| 30.2.0.3 | MapleStory 2 |

Files of Bethesda's games carry a second version number of the maker, and Skyrim Special Edition, Fallout 4 and Fallout 76 replace the general mesh blocks by one of their own (`BSTriShape`). The endings `.kf` and `.kfa` stand for files of the same build that hold only animation.

A [texture of Divinity II](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_NIF_GAMEBYRO_NiPersistentSrcTextureRendererData_20_3_0_9.java) is a complete NIF file of version 20.3.0.9 with a single block, `NiPersistentSrcTextureRendererData`.

## What opens it

| Program | What it does |
|---|---|
| NifSkope | shows and edits NIF files; built on the NifTools description |
| OpenMW | loads the files of Morrowind, and those of later Bethesda games as far as it knows their blocks |
| Game Extractor | shows the single-texture files of Divinity II |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- NifTools keep a machine-readable description of all known versions and blocks: [nif.xml](https://github.com/niftools/nifxml/blob/292bb9403cbf4052c58d66e80906b6bde1700779/nif.xml). Their tools are generated from it.
- [The reader of OpenMW](https://github.com/OpenMW/openmw/blob/da1d0d19baa3ce2e7167d2c7c90c67e245f64238/components/nif/niffile.cpp) is written separately and covers mainly the games of Bethesda; [its geometry and pixel blocks](https://github.com/OpenMW/openmw/blob/da1d0d19baa3ce2e7167d2c7c90c67e245f64238/components/nif/data.cpp) are in a second file.
- [Just Solve the File Format Problem: NIF](https://fileformats.archiveteam.org/wiki/NIF)

## Samples

None recorded yet.

## Original software

- [The Elder Scrolls III: Morrowind, Game of the Year Edition](https://archive.org/details/the-elder-scrolls-iii-morrowind-goty) (Bethesda, 2002, Windows)
- [The Elder Scrolls IV: Oblivion](https://archive.org/details/oblivionnl) (Bethesda, 2006, Windows): DVD image, English game with a Dutch cover
- [Sid Meier's Civilization IV](https://archive.org/details/Nova_SidMeiersCivilizationIVUSA) (Windows): the two American discs

None of them was opened for this page.

## Related formats

[DirectDraw Surface](../d/directdraw-surface.md) shares the compressed pixel formats. The engine's `.kfm` file, which ties a model to its `.kf` files, is a different format.

## Technical specification

Numbers are little-endian. From version 20.0.0.3 on a byte says so (1), and 0 stands for big-endian numbers, as on some consoles.

**Header**

| Size | Meaning |
|---|---|
| line | text ended by `0A`; until version 3.1.0.0 three lines of copyright follow |
| 4 | version, highest part in the highest byte: `0x14000004` is 20.0.0.4 (from 3.1.0.1) |
| 1 | byte order: 0 big, 1 little (from 20.0.0.3) |
| 4 | user version, a number of the game's maker (from 10.0.1.8) |
| 4 | number of blocks (from 3.1.0.1) |
|   | Bethesda's header, only in files of that maker: a 4-byte version and texts about author and export |
|   | a 4-byte length and that many bytes of extra data (from 30.0.0.0) |
| 2 | number of block types (from 5.0.0.1) |
|   | the type names, each with a 4-byte length in front; version 20.3.1.2 has 4-byte hashes instead |
| 2 per block | which type the block has, counted from 0; the highest bit seems to be a flag for physics blocks |
| 4 per block | size of the block in bytes (from 20.2.0.5) |
| 4 | number of strings (from 20.1.0.1) |
| 4 | length of the longest string |
|   | the strings, each with a 4-byte length in front |
| 4 | number of groups, then 4 bytes for each (from 5.0.0.6) |

The blocks follow one after another. Before version 5.0.0.1 each block starts with the name of its type (4-byte length and text). OpenMW also skips four zero bytes in front of each block in the versions from 10.0 up to, but not including, 10.2. Without block sizes a reader has to know every block type in the file to get to the end.

After the last block come the number of roots (4 bytes) and the block number of each root (from 3.3.0.13).

**Common values**

- A reference to another block is a signed 4-byte number, counted from 0. −1 means none.
- A text is a 4-byte length and the characters. From 20.1.0.3 on it is a number in the string list of the header, with −1 for none.
- A truth value takes 4 bytes up to version 4.0.0.2 and 1 byte from 4.1.0.1 on.
- A colour is three or four floats in the order red, green, blue, alpha.
- A quaternion is stored with w first, then x, y, z.
- A rotation matrix has 9 floats. OpenMW takes the first three as the first row of a matrix that is multiplied with a column vector.

**Nodes**

Every node or shape starts with its name, its extra data and a reference to a controller for animation. Then come flags (2 bytes, 4 in later Bethesda files), the position (3 floats), the rotation (9 floats) and one scale factor. A node goes on with the number of its children and a reference to each, followed by the same for its effects. A shape refers to a data block and, if it has a skeleton, to a skin block.

**Triangle data (`NiTriShapeData`)**

| Size | Meaning |
|---|---|
| 4 | group number (from 10.1.0.114) |
| 2 | number of vertices |
| 1 + 1 | flags about keeping and compressing the data (from 10.1.0.0) |
| truth value | whether positions follow |
| 12 each | positions, 3 floats |
| 2 | flags: the lowest 6 bits count the texture coordinate sets, 4096 says that tangents are present (from 10.0.1.0). Up to version 4.2.2.0 this field comes after the colours |
| truth value | whether normals follow |
| 12 each | normals, then all tangents and all bitangents if flagged |
| 16 | bounding sphere: centre and radius |
| truth value | whether vertex colours follow |
| 16 each | colours, 4 floats |
| 8 each | texture coordinates, 2 floats, one set after another |
|   | further fields that depend on the version |
| 2 | number of triangles |
| 4 | three times that number |
| truth value | whether triangles follow (later versions) |
| 6 each | three 2-byte vertex numbers, counted from 0 |

`NiTriStripsData` starts in the same way and ends with triangle strips: a 2-byte count, the 2-byte length of each strip, then their vertex numbers.

**Pixel data (`NiPixelData`)**

The pixel format is a 4-byte number:

| Number | Pixels |
|---|---|
| 0 | RGB, 8 bits each |
| 1 | RGBA, 8 bits each |
| 2, 3 | index into a palette, without and with alpha |
| 4 | DXT1 |
| 5 | DXT3 |
| 6 | DXT5 |
| 7 to 15 | bump maps and formats for certain consoles or drawing cards |

Up to version 10.4.0.1 four 4-byte colour masks (red, green, blue, alpha), the number of bits per pixel (4 bytes; 0 for compressed pixels) and 8 bytes for quick comparison follow, from 10.1.0.0 on also 4 bytes for the tiling. Later versions have a 1-byte number of bits, 4 bytes for the renderer, 4 bytes of extra data, 1 byte of flags, 4 bytes for the tiling, a byte for sRGB (from 20.3.0.4), and four channel records of 10 bytes: type (0 red, 1 green, 2 blue, 3 alpha, 4 compressed, 19 empty), storage, number of bits, signed or not.

Then all versions go on in the same way: a reference to a palette block, the number of image sizes, the number of bytes per pixel (4 each); for each image size its width, height and the offset of its data (4 each); the number of data bytes; the number of faces (from 10.4.0.2); and the pixels. A palette block has a byte for alpha, a 4-byte count (256 or 16) and 4 bytes for each colour.

`NiPersistentSrcTextureRendererData` holds pixels that are already arranged for one drawing system. It has the same fields, with the number of padding bytes (from 20.2.0.6) in front of the number of faces and the number of the platform or renderer behind it.

## Open questions and notes

- The two readers draw some limits differently. OpenMW expects the byte for the byte order only from version 20.0.0.4 on, NifTools from 20.0.0.3.
- NifTools call the rotation matrix "column-major" and OpenMW reads it by rows. This is a difference of convention (row or column vectors), but it should be checked with a file.
- Game Extractor reads pixel format 5 as DXT5, while NifTools name it DXT3. It also describes the fields after the format number as unknown.
- The direction of the axes is up to the game; the sources opened here do not name one.
- The page describes only the most common blocks. The NifTools file lists several hundred.

## Sources

- Date: <https://en.wikipedia.org/wiki/Gamebryo>
- [Reader of Game Extractor for the Divinity II textures](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_NIF_GAMEBYRO_NiPersistentSrcTextureRendererData_20_3_0_9.java)
- [nif.xml](https://github.com/niftools/nifxml/blob/292bb9403cbf4052c58d66e80906b6bde1700779/nif.xml)
- [The reader of OpenMW](https://github.com/OpenMW/openmw/blob/da1d0d19baa3ce2e7167d2c7c90c67e245f64238/components/nif/niffile.cpp)
- [its geometry and pixel blocks](https://github.com/OpenMW/openmw/blob/da1d0d19baa3ce2e7167d2c7c90c67e245f64238/components/nif/data.cpp)
- [Just Solve the File Format Problem: NIF](https://fileformats.archiveteam.org/wiki/NIF)
