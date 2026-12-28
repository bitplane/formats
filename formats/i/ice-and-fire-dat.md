---
id: ice-and-fire-dat
name: "Ice and Fire DAT textures"
also_known_as: ["ITexture"]
kinds: ["texture"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Zombie Studios"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Ice and Fire DAT textures

Data of the game Ice and Fire. Such a file is a chain of named parts of many kinds, from walls to moving figures. The parts called `ITexture` are pictures with 256 colours.

## How to recognise it

A part starts with its kind, for example `ITexture` or `ISprite`, in 16 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.dat` files, but shows the textures without their palette |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_ITEXTURE_ITEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_ITEXTURE_ITEXTURE.java) and [`Plugin_DAT_ITEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_ITEXTURE.java)

## Samples

- On the disc below, in `IF/DATA`: `MAZE1.DAT` (3,649,202 bytes) to `MAZE8.DAT`, `MS1.DAT`, `SCENE3D1.DAT` and others

## Original software

- [Ice and Fire](https://archive.org/details/Ice_and_Fire_Win31_1995), Windows 3.1, 1995, image of the disc

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, the low byte first. Each part has a head of 32 bytes: the kind and the name, 16 bytes each. The length isn't there, so a reader must know all the kinds to come through the file.

**`ITexture`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of sizes |
| 2 | 2 | not known, 0 or 1 |
| 4 | 2 | width, as a power of 2 |
| 6 | 2 | height, as a power of 2 |
| 8 | | the pixels, one byte each |

Each following size has its own width and height in front, 2 bytes each, and is half as wide and high.

**`ISprite`:** an unknown byte, the number of entries (1 byte), the length of the data (2 bytes) and 2 zeroes. Then 5 bytes for each entry, perhaps a place and one more byte, and the data. How a sprite is packed isn't known.

The other kinds name textures and figures by their names of 16 bytes: `ITextureMat`, `IAnimSwitchMat` and `IAnimKind` have lists of names for moving pictures.

## Open questions and notes

- Where the palette is isn't known.
- The reader says only that the game is for the PC.
- This rests on one reader.

## Sources

- Date, platform: [the game at archive.org](https://archive.org/details/Ice_and_Fire_Win31_1995)
- [`Viewer_DAT_ITEXTURE_ITEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_ITEXTURE_ITEXTURE.java)
- [`Plugin_DAT_ITEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_ITEXTURE.java)
- Maker: [Wikipedia: Ice & Fire](https://en.wikipedia.org/wiki/Ice_%26_Fire)
