---
id: minecraft-map-item
name: "Minecraft map item"
also_known_as: ["map_0.dat", "filled map"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "Android", "iOS"]
developers: ["Mojang"]
first_released: "<=2011"
date_basis: "sourced limit: Image Map's table of versions starts with Beta 1.8, and the game left its test phase in November 2011, Wikipedia"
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

# Minecraft map item

A map that a player of Minecraft draws by walking around with it. It is a picture of 128 x 128 points in a fixed set of colours, stored with the place in the world that it shows. Players also use it to hang pictures of their own on walls.

## How to recognise it

In the Java edition each map is a file `map_0.dat`, `map_1.dat` and so on in the folder `data` of the world. It is gzip-compressed, so it starts with `1F 8B`. Unpacked, it is a tree of named values (Minecraft's NBT) which starts with `0A`. It holds a group `data`, and in it `colors` with 16,384 bytes.

Many other files of the game also end in `.dat` and are NBT.

## Versions and variants

| Edition | Where the map is | Points |
|---|---|---|
| Java | a file per map | 1 byte each, a number in a fixed table of colours |
| Bedrock | an entry `map_` and the number in the world's LevelDB database; no file of its own | 4 bytes each: red, green, blue, opacity |

The Java table of colours has grown with the game:

| Version | Change |
|---|---|
| Beta 1.8 | colours 0 to 13; the four shades are 180, 220, 255 and 220 |
| 1.7 | colours 14 to 35 added; the last shade is now 135 |
| 1.8 | colours 3, 10, 13, 14 and 34 changed |
| 1.12 | colours 36 to 51 added |
| 1.16 | colours 52 to 58 added |
| 1.17 | colours 59 to 61 added |
| 26.1 | the files are now `data/minecraft/maps/0.dat` and so on |

## What opens it

| Program | What it does |
|---|---|
| Minecraft | the original |
| [Image Map](https://github.com/tryashtar/image-map) (open source, Windows) | shows the maps of a world, both editions, and turns pictures into maps |
| [Cuberite](https://github.com/cuberite/cuberite) (open source) | a server for the game; reads and writes the Java form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MapSerializer.cpp](https://github.com/cuberite/cuberite/blob/7fd3fa5c9345a3f1b949c0988c4849db00a68486/src/WorldStorage/MapSerializer.cpp), Cuberite's reader and writer, with [Map.cpp](https://github.com/cuberite/cuberite/blob/7fd3fa5c9345a3f1b949c0988c4849db00a68486/src/Map.cpp) for the order of the points and [FastNBT.cpp](https://github.com/cuberite/cuberite/blob/7fd3fa5c9345a3f1b949c0988c4849db00a68486/src/WorldStorage/FastNBT.cpp) for NBT
- [versions.yaml](https://github.com/tryashtar/image-map/blob/2034bd7c40b29e4db8b7b23f6ea8d5cef76a4b31/ImageMap4.CMD/Resources/versions.yaml), Image Map's table of colours and fields for each version, with [JavaVersion.cs](https://github.com/tryashtar/image-map/blob/2034bd7c40b29e4db8b7b23f6ea8d5cef76a4b31/ImageMap4.CMD/Versions/JavaVersion.cs) and [BedrockWorld.cs](https://github.com/tryashtar/image-map/blob/2034bd7c40b29e4db8b7b23f6ea8d5cef76a4b31/ImageMap4.CMD/Models/BedrockWorld.cs)

## Samples

None recorded yet.

## Original software

Minecraft

## Related formats

- [Minecraft 3DS texture (3DST)](../m/minecraft-3ds-3dst.md): textures of the game on the Nintendo 3DS
- [Minecraft world](../m/minecraft-world.md): the blocks of the world

## Technical specification

**The tree of values (NBT).** Every value is a byte for its kind, a name (length in 2 bytes, then the letters) and its content. Numbers in the Java edition are high byte first.

| Kind | Content |
|---|---|
| 0 | end of a group |
| 1, 2, 3, 4 | whole number of 1, 2, 4 or 8 bytes |
| 5, 6 | floating point number of 4 or 8 bytes |
| 7 | bytes: a count in 4 bytes, then the bytes |
| 8 | text: a length in 2 bytes, then the letters |
| 9 | list: the kind of its members, a count in 4 bytes, then the contents without kind and name |
| 10 | group: values up to an end mark |
| 11 | list of 4-byte numbers: a count, then the numbers |

**The map.** The outermost group has no name and holds the group `data`:

| Name | Kind | Meaning |
|---|---|---|
| `scale` | 1 | each point covers 2 to the power of this many blocks in each direction |
| `dimension` | 1, later text | which of the game's worlds it shows |
| `xCenter`, `zCenter` | 3 | the place in the middle of the map |
| `width`, `height` | 2 | 128 and 128; no longer written by newer versions |
| `locked` | 1 | the map no longer changes (from 1.14) |
| `trackingPosition`, `unlimitedTracking` | 1 | whether players are shown |
| `colors` | 7 | the points |

The points go row by row from the north-west: number = z x 128 + x.

**Colours in the Java edition.** The byte is colour x 4 + shade. Each part of the colour is multiplied by 180, 220, 255 or 135 for shade 0, 1, 2 or 3, and divided by 255. Colour 0 is see-through. The table since version 1.17, from Image Map:

| Colours | Red, green, blue in hex |
|---|---|
| 1 to 8 | 7FB238, F7E9A3, C7C7C7, FF0000, A0A0FF, A7A7A7, 007C00, FFFFFF |
| 9 to 16 | A4A8B8, 976D4D, 707070, 4040FF, 8F7748, FFFCF5, D87F33, B24CD8 |
| 17 to 24 | 6699D8, E5E533, 7FCC19, F27FA5, 4C4C4C, 999999, 4C7F99, 7F3FB2 |
| 25 to 32 | 334CB2, 664C33, 667F33, 993333, 191919, FAEE4D, 5CDBD5, 4A80FF |
| 33 to 40 | 00D93A, 815631, 700200, D1B1A1, 9F5224, 95576C, 706C8A, BA8524 |
| 41 to 48 | 677535, A04D4E, 392923, 876B62, 575C5C, 7A4958, 4C3E5C, 4C3223 |
| 49 to 56 | 4C522A, 8E3C2E, 251610, BD3031, 943F61, 5C191D, 167E86, 3A8E8C |
| 57 to 61 | 562C3E, 14B485, 646464, D8AF93, 7FA796 |

The colours that differed in versions before 1.8 are in the same table of Image Map.

The file `idcounts.dat` in the same folder holds the number of the last map.

## Open questions and notes

- Cuberite reads `idcounts.dat` as plain NBT. Image Map writes it compressed with gzip, with another structure.
- The game's community wiki has a page on this format. It was not read, as the site refuses automated visits.
- Not known from the sources here: the icons that newer versions store with a map.

## Sources

- Date: [Minecraft](https://en.wikipedia.org/wiki/Minecraft), Wikipedia
- [MapSerializer.cpp](https://github.com/cuberite/cuberite/blob/7fd3fa5c9345a3f1b949c0988c4849db00a68486/src/WorldStorage/MapSerializer.cpp)
- [Map.cpp](https://github.com/cuberite/cuberite/blob/7fd3fa5c9345a3f1b949c0988c4849db00a68486/src/Map.cpp)
- [FastNBT.cpp](https://github.com/cuberite/cuberite/blob/7fd3fa5c9345a3f1b949c0988c4849db00a68486/src/WorldStorage/FastNBT.cpp)
- [versions.yaml](https://github.com/tryashtar/image-map/blob/2034bd7c40b29e4db8b7b23f6ea8d5cef76a4b31/ImageMap4.CMD/Resources/versions.yaml)
- [JavaVersion.cs](https://github.com/tryashtar/image-map/blob/2034bd7c40b29e4db8b7b23f6ea8d5cef76a4b31/ImageMap4.CMD/Versions/JavaVersion.cs)
- [BedrockWorld.cs](https://github.com/tryashtar/image-map/blob/2034bd7c40b29e4db8b7b23f6ea8d5cef76a4b31/ImageMap4.CMD/Models/BedrockWorld.cs)
- Platforms: [Wikipedia: Minecraft](https://en.wikipedia.org/wiki/Minecraft); the game is also there for many consoles
