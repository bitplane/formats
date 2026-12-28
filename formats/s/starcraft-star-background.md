---
id: starcraft-star-background
name: "StarCraft star background"
also_known_as: ["SPK"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spk"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Blizzard Entertainment"]
first_released: "<=1998"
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

# StarCraft star background

The stars behind the space platform maps in StarCraft. The file `star.spk` holds several layers of small star pictures and says where each one goes. The layers scroll at different speeds, which gives depth.

## How to recognise it

There is no signature. The game's file is called `star.spk`. It starts with the number of layers.

## Versions and variants

| Variant | Date | What differs |
|---|---|---|
| Original game | 1998 | star pictures are inside the file |
| StarCraft: Remastered | 2017 | only places and sizes; the pictures are in `star.dds.grp` |

## What opens it

| Program | What it does |
|---|---|
| [PyMS](https://github.com/poiuyqwert/PyMS) (open source) | its part PySPK edits the original kind and turns it into BMP and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Staredit Network Wiki: SPK Format](https://wiki.staredit.net/wiki/SPK_Format): the layout of both variants
- [PyMS: `SPK.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/SPK.py): a reader and writer for the original kind
- [PyMS: help on SPK](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/Help/Files/SPK.md): what the file is for and which palette it uses

## Samples

None recorded yet.

## Original software

- [StarCraft, demo](https://archive.org/details/SCDEMO), Windows, 1998
- [StarCraft, shareware version](https://archive.org/details/StarCraftUSAShareware), 1998, disc image
- [StarCraft](https://archive.org/details/starcraft-1998-blizzard-cd), 1998, CD

## Related formats

None recorded yet.

## Technical specification

The wiki gives the sizes of the numbers but not their byte order. PyMS reads and writes the original kind as little-endian.

### Original

1. The number of layers, 2 bytes.
2. For each layer, the number of stars in it, 2 bytes.
3. For each star: x (2 bytes), y (2 bytes), place of its picture in the file (4 bytes). Several stars can share one picture.
4. The pictures. Each has a width (2 bytes), a height (2 bytes) and one byte per pixel. Pixels of value 0 are transparent, in effect: the pictures are drawn over black. The palette is not in the file: the game uses that of the space platform maps, `platform.wpe`.

The stars are stored from the last layer to the first, according to the wiki. PyMS takes them from the first to the last, in the order of the counts. It allows up to 5 layers, each 648 by 488 pixels.

### Remastered

| Size | Meaning |
|---|---|
| 4 | number of layers |
| 4 | place of the first star |

Then, for each layer:

| Size | Meaning |
|---|---|
| 4 | number of stars |
| 2 | width of the layer: 648, 1296 or 2592, for the three picture sizes of the game |
| 2 | height of the layer: 488, 976 or 1952 |

Then, for each star, again from the last layer to the first, six 2-byte numbers: x and y in the layer, x and y in the sheet of pictures, width and height. `star.dds.grp` has one sheet for each layer.

## Open questions and notes

- The byte order of the remastered kind is not stated.
- Whether the first group of stars belongs to the nearest or the farthest layer is open: see the two readings above.

## Sources

- Date: [Wikipedia: StarCraft](https://en.wikipedia.org/wiki/StarCraft_(video_game)) (1998, and August 2017 for the remaster)
- [PyMS: `SPK.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/SPK.py)
- [PyMS: help on SPK](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/Help/Files/SPK.md)
- [Staredit Network Wiki: SPK Format](https://wiki.staredit.net/wiki/SPK_Format)
