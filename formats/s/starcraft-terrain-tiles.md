---
id: starcraft-terrain-tiles
name: "StarCraft terrain tiles (CV5, VX4, VR4 and WPE)"
also_known_as: ["StarCraft tileset", "VF4", "VX4EX"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["cv5", "vx4", "vx4ex", "vr4", "vf4", "wpe"]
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

# StarCraft terrain tiles (CV5, VX4, VR4 and WPE)

The ground of StarCraft maps. Five files with the same name make one tileset, such as `badlands`. The smallest parts are pieces of 8 × 8 pixels. Sixteen of them make a tile of 32 × 32, and sixteen tiles make a group.

## How to recognise it

None of the files has a signature. The name ending tells them apart. A `.wpe` file always has 1,024 bytes; the others are a multiple of the size of their records.

## Versions and variants

| File | Record | Content |
|---|---|---|
| `.cv5` | 52 bytes | group: settings and 16 tile numbers |
| `.vx4` | 32 bytes | tile: 16 pieces |
| `.vx4ex` | 64 bytes | the same with 4-byte numbers, for more than 32,767 pieces |
| `.vr4` | 64 bytes | piece: 8 × 8 pixels |
| `.vf4` | 32 bytes | what units can do on each piece of a tile |
| `.wpe` | 4 bytes | colour |

## What opens it

| Program | What it does |
|---|---|
| [PyMS](https://github.com/poiuyqwert/PyMS) (part PyTILE) | reads and writes all files, also as BMP. Its repository has files for Claude (`.claude/CLAUDE.md`); none of the commits looked at is marked |
| [OpenBW](https://github.com/OpenBW/openbw) | an open rebuild of the StarCraft engine that draws the maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PyMS: [help on tilesets](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/Help/Files/Tilesets/Tilesets.md), and the readers [`CV5.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/Tileset/CV5.py), [`VX4.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/Tileset/VX4.py), [`VR4.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/Tileset/VR4.py) and [`VF4.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/Tileset/VF4.py)
- [`ui.h`](https://github.com/OpenBW/openbw/blob/4b046d5f65302b10cb0a745f0fecd37ec85b20a8/ui/ui.h) of OpenBW: function `load_tileset_image_data`
- [Terrain format](https://wiki.staredit.net/wiki/Terrain_Format) in the Staredit Network wiki (not checked: the site closed the connection)

## Samples

None recorded yet.

## Original software

- [StarCraft, demo](https://archive.org/details/SCDEMO), Windows, 1998
- [StarCraft, shareware version](https://archive.org/details/StarCraftUSAShareware), 1998, disc image
- [StarCraft](https://archive.org/details/starcraft-1998-blizzard-cd), 1998, CD

## Related formats

- [Blizzard sprite (GRP)](../b/blizzard-grp.md): units and buildings
- [StarCraft star background](../s/starcraft-star-background.md): what is behind the space platforms
- [Warcraft II archive (WAR)](../w/warcraft-2-war.md): the older game, with a tileset made in a similar way

## Technical specification

All numbers have the low byte first. No file has a header; each is a plain list of records, and a number in one file is a place in the list of the next.

**`.vr4`**: 64 bytes for 8 × 8 pixels, one byte each, rows from the top.

**`.vx4`**: 16 numbers of 2 bytes for the 4 × 4 pieces, row by row from the top left. Bit 0 says that the piece is mirrored left to right. The other bits are the number of the piece. `.vx4ex` has 4-byte numbers.

**`.wpe`**: 256 colours of 4 bytes: red, green, blue and a byte that isn't used.

**`.vf4`**: 16 numbers of 2 bytes, one for each piece of the tile:

| Bit | Meaning |
|---|---|
| 0 | units can walk here |
| 1 | middle height |
| 2 | high ground |
| 3 | blocks the view |
| 4 | ramp |

**`.cv5`**: 26 numbers of 2 bytes:

| Number | Meaning for normal ground | Meaning for a doodad (kind 1) |
|---|---|---|
| 1 | kind | 1 |
| 2 | flags, such as whether one can build here | flags |
| 3 | left edge | number of the picture on top |
| 4 | upper edge | "scr" in PyMS, which does not explain it further |
| 5 | right edge | number of the name |
| 6 | lower edge | not known |
| 7 | left piece | number of its entry in `dddata.bin` |
| 8 | upper piece | width |
| 9 | right piece | height |
| 10 | lower piece | not known |
| 11–26 | the 16 tiles | the 16 tiles |

A doodad is a tree, a rock or another thing larger than one tile. Its first tile numbers are in one group, the next row in the next group.

## Open questions and notes

None recorded yet.

## Sources

- <https://en.wikipedia.org/wiki/StarCraft_(video_game)>: year of the game
- [help on tilesets](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/Help/Files/Tilesets/Tilesets.md)
- [`CV5.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/Tileset/CV5.py)
- [`VX4.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/Tileset/VX4.py)
- [`VR4.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/Tileset/VR4.py)
- [`VF4.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/Tileset/VF4.py)
- [`ui.h`](https://github.com/OpenBW/openbw/blob/4b046d5f65302b10cb0a745f0fecd37ec85b20a8/ui/ui.h)
- [Terrain format](https://wiki.staredit.net/wiki/Terrain_Format)
