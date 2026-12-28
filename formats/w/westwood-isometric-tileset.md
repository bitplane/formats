---
id: westwood-isometric-tileset
name: "Westwood isometric tileset"
also_known_as: ["TMP (Tiberian Sun and Red Alert 2)"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tem", "sno", "urb", "ubn", "lun", "des"]
mime_types: []
platforms: ["Windows"]
developers: ["Westwood Studios"]
first_released: "<=1999"
date_basis: "sourced limit: Command & Conquer: Tiberian Sun, August 1999, Wikipedia"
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

# Westwood isometric tileset

A piece of ground for the maps of Command & Conquer: Tiberian Sun and Red Alert 2, such as a cliff or a stretch of road. It is made of diamond-shaped tiles with 256 colours. Each tile also has a picture of depths, so that the game can draw a vehicle behind a cliff.

## How to recognise it

There is no signature. OpenRA tests the file like this: take the width and the height of a tile at offsets 8 and 12, go to the first tile that is there, and look at the number 12 bytes into it. It must be width x height / 2 + 52. That is 628 for tiles of 48 x 24 pixels and 952 for tiles of 60 x 30.

## Versions and variants

| Game | Size of a tile |
|---|---|
| Tiberian Sun (1999) | 48 x 24 pixels |
| Red Alert 2 (2000) | 60 x 30 pixels |

The extension names the kind of landscape: `.tem` temperate, `.sno` snow and `.urb` city. The endings `.ubn`, `.lun` and `.des` are only known from a list of the game's file types.

The older games used square tiles of 24 x 24 pixels in another layout, partly with the same endings: see [Command & Conquer tileset](../c/command-and-conquer-tileset.md).

## What opens it

| Program | What it does |
|---|---|
| [OpenRA](https://www.openra.net/) (open source) | a new engine for these games; reads the pictures and the depths |
| [XCC Mixer](https://github.com/OlafvdSpek/xcc) (open source, Windows) | reads them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TmpTSLoader.cs](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/SpriteLoaders/TmpTSLoader.cs), OpenRA's reader
- [cc_structures.h](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/cc_structures.h) and [tmp_ts_file.cpp](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/tmp_ts_file.cpp), the header and the reader of the XCC tools
- OpenRA's lists of tiles: [temperate.yaml](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/mods/ts/tilesets/temperate.yaml) for Tiberian Sun, and [snow.yaml](https://github.com/OpenRA/ra2/blob/61e24e3c1d7b586aa55a86096d29e1559aa9b994/mods/ra2/tilesets/snow.yaml) for Red Alert 2

## Samples

None recorded yet.

## Original software

- [Command & Conquer: Tiberian Sun, demo](https://archive.org/details/CommandConquerTiberianSunDemo), Westwood Studios, 1999, Windows, installer
- [Command & Conquer: Tiberian Sun with Firestorm](https://archive.org/details/official-cn-ctiberian-sun), Windows, the later free release
- [Command & Conquer: Tiberian Sun](https://archive.org/details/cnc-tiberiansun-nod-108), 1999, Windows, disc image. The files of the game are inside `INSTALL/TIBSUN.MIX`

## Related formats

- [Command & Conquer tileset](../c/command-and-conquer-tileset.md): the square tiles of the older games
- [Westwood SHP](../w/westwood-shp.md): sprites of the same games
- [Westwood voxel model (VXL)](../w/westwood-vxl.md): the vehicles of the same games

## Technical specification

Numbers are 4 bytes, low byte first, unless stated.

| Offset | Meaning |
|---|---|
| 0 | width of the piece in tiles |
| 4 | height of the piece in tiles |
| 8 | width of a tile in pixels |
| 12 | height of a tile in pixels, half the width |
| 16 | for each place in the piece, row by row: where its tile begins, counted from the start of the file. 0 means that there is no tile |

Each tile starts with 52 bytes:

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | 4 | x of the tile within the piece, in pixels |
| 4 | 4 | y of the tile within the piece |
| 8 | 4 | where the extra picture begins, counted from the start of the tile |
| 12 | 4 | where the depths begin, counted the same way |
| 16 | 4 | where the depths of the extra picture begin, counted the same way |
| 20 | 4 | x of the extra picture, in the same coordinates as the tile |
| 24 | 4 | y of the extra picture |
| 28 | 4 | width of the extra picture |
| 32 | 4 | height of the extra picture |
| 36 | 4 | flags: bit 0 has an extra picture, bit 1 has depths, bit 2 has a damaged form |
| 40 | 1 | height of the ground, in steps |
| 41 | 1 | kind of ground |
| 42 | 1 | kind of slope |
| 43 | 3 | colour on the radar map, left half: red, green, blue |
| 46 | 3 | the same for the right half |
| 49 | 3 | not used |

After it come, in this order:

1. The tile: width x height / 2 bytes, one palette number per pixel.
2. Its depths, the same number of bytes.
3. If bit 0 is set, the extra picture: a plain rectangle, one byte per pixel, where 0 is see-through. It holds what sticks out of the diamond, such as the face of a cliff.
4. The depths of the extra picture, the same number of bytes.

**The diamond** is stored without its empty corners. The first row has 4 pixels. Each row is 4 pixels wider than the one before until the full width is reached, in row number height / 2. Then each row is 4 pixels narrower, and the last one is empty. Every row is centred.

The colours are in a separate palette file.

## Open questions and notes

- Both readers take the depths of the tile as always there, whatever bit 1 says.
- OpenRA leaves out depths of 32 and more in the extra picture, and says that this limit comes from the XCC source.
- XCC draws a tile half a tile height further up for each step of ground height.
- Not known: how the damaged form is stored.

## Sources

- Date: [Command & Conquer: Tiberian Sun](https://en.wikipedia.org/wiki/Command_%26_Conquer:_Tiberian_Sun) and [Red Alert 2](https://en.wikipedia.org/wiki/Command_%26_Conquer:_Red_Alert_2), Wikipedia
- Endings: [mod.yaml](https://github.com/OpenRA/ra2/blob/61e24e3c1d7b586aa55a86096d29e1559aa9b994/mods/ra2/mod.yaml) of OpenRA's Red Alert 2
- [TmpTSLoader.cs](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Cnc/SpriteLoaders/TmpTSLoader.cs)
- [cc_structures.h](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/cc_structures.h)
- [tmp_ts_file.cpp](https://github.com/OlafvdSpek/xcc/blob/6f91bf8b00d3acabb1be765118a37c0cb74e85ec/misc/tmp_ts_file.cpp)
- [temperate.yaml](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/mods/ts/tilesets/temperate.yaml)
- [snow.yaml](https://github.com/OpenRA/ra2/blob/61e24e3c1d7b586aa55a86096d29e1559aa9b994/mods/ra2/tilesets/snow.yaml)
