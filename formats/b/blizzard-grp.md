---
id: blizzard-grp
name: "Blizzard sprite (GRP)"
also_known_as: ["StarCraft GRP", "Warcraft II GFX and GFU"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["grp"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Blizzard Entertainment"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the first game known to use it"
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

# Blizzard sprite (GRP)

Moving figures in StarCraft and Warcraft II. One file has all pictures of a unit, a building, an explosion or a set of buttons. Each picture is only as large as what can be seen, and its clear parts are packed.

## How to recognise it

There is no signature. The file starts with three 2-byte numbers: the number of pictures, the width and the height. Pictures are at most 256 pixels wide and high in PyMS. The first of the 4-byte places after that points just behind the list of pictures, or further.

## Versions and variants

| Version | Used by | What changed |
|---|---|---|
| packed | StarCraft, Warcraft II | rows are packed |
| not packed | StarCraft, Warcraft II ("GFU" in Wargus) | bare pixels; a picture can be wider than 255 |

## What opens it

| Program | What it does |
|---|---|
| [PyMS](https://github.com/poiuyqwert/PyMS) (part PyGRP) | reads and writes them, also as BMP. Its repository has files for Claude (`.claude/CLAUDE.md`); none of the commits looked at is marked |
| [Wargus](https://github.com/Wargus/wargus) (`wartool`) | takes them out of Warcraft II as PNG |
| [OpenBW](https://github.com/OpenBW/openbw) | an open rebuild of the StarCraft engine that reads the packed kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`GRP.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/GRP.py) and the [help on GRP](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/Help/Files/GRP.md) of PyMS
- [`wartool.cpp`](https://github.com/Wargus/wargus/blob/24672aed09c5732f555fad4d52f24ce6f050ae32/wartool.cpp) of Wargus: functions `ConvertGraphic`, `DecodeGfxEntry` and `DecodeGfuEntry`
- [`bwgame.h`](https://github.com/OpenBW/openbw/blob/4b046d5f65302b10cb0a745f0fecd37ec85b20a8/bwgame.h) of OpenBW: function `read_grp`
- [GRP image format](https://wiki.staredit.net/wiki/GRP_Image_Format) in the Staredit Network wiki (not checked: the site closed the connection)

## Samples

None recorded yet.

## Original software

- [StarCraft Demo](https://archive.org/details/SCDEMO), Blizzard Entertainment, 1998, for Windows
- [Warcraft II: Tides of Darkness, shareware version 1.08](https://archive.org/details/Warcraft-II-Tides-of-Darkness-Shareware), 1996
- [Warcraft II: Tides of Darkness, American edition](https://archive.org/details/WarCraftIITidesOfDarknessUSA), 1995

None of them was opened for this page.

## Related formats

- [Warcraft II archive (WAR)](../w/warcraft-2-war.md): the archive that holds the pictures of Warcraft II
- [StarCraft terrain tiles (CV5, VX4, VR4 and WPE)](../s/starcraft-terrain-tiles.md): the ground of StarCraft
- [StarCraft font (FNT)](../s/starcraft-fnt.md): its letters

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pictures |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 8 each | the pictures |

Each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | left side of the drawn part |
| 1 | 1 | top of the drawn part |
| 2 | 1 | width of the drawn part |
| 3 | 1 | height of the drawn part |
| 4 | 4 | place of its data from the start of the file |

In the kind that isn't packed, the top bit of the place means that 256 has to be added to the width.

### Data that isn't packed

One byte for each pixel of the drawn part, rows from the top. Nothing in the file says which kind it is; Wargus knows it from its list of entries, and PyMS tries.

### Packed data

First a 2-byte number for each row: where the row starts, from the start of this picture's data. Two rows can point to the same place. A row is a chain of commands until its width is full:

| Byte n | Meaning |
|---|---|
| 0x80–0xFF | n − 0x80 clear pixels |
| 0x40–0x7F | the next byte is repeated n − 0x40 times |
| 0x01–0x3F | n pixels follow |

Colour 0 is clear. In StarCraft colours 8 to 15 are replaced by the colours of the player. The palette isn't in the file; PyMS brings the palettes of the game for each use.

Units of StarCraft have 17 pictures for each step of a movement, for the directions from north to south. The game mirrors them for the other directions.

## Open questions and notes

- The reader in bw-engine, another open rebuild, takes the list of pictures as plain 4-byte places, with the box in front of the data. That does not agree with the three readers above.

## Sources

- <https://en.wikipedia.org/wiki/Warcraft_II:_Tides_of_Darkness>: year of the game
- [bw-engine, `grp.rs`](https://github.com/broodwar-live/bw-engine/blob/1a8490678bd1414c71b53247a2a613c5762f419e/crates/bw-engine/src/grp.rs)
- [`GRP.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/GRP.py)
- [help on GRP](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/Help/Files/GRP.md)
- [`wartool.cpp`](https://github.com/Wargus/wargus/blob/24672aed09c5732f555fad4d52f24ce6f050ae32/wartool.cpp)
- [`bwgame.h`](https://github.com/OpenBW/openbw/blob/4b046d5f65302b10cb0a745f0fecd37ec85b20a8/bwgame.h)
- [GRP image format](https://wiki.staredit.net/wiki/GRP_Image_Format)
