---
id: mah-jongg-v-g-a-tile-set
name: "Mah Jongg -V-G-A- tile set"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tis", "til", "icn", "cfg"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Ron Balewski"]
first_released: "<=1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Mah Jongg -V-G-A- tile set"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mahJonggVGATileSet"]
opened_by: "open tool"
status: researched
needs: []
---

# Mah Jongg -V-G-A- tile set

Pictures of the tiles for Mah Jongg -V-G-A-, a DOS solitaire game by Ron Balewski, and for his Mah Jongg for Windows. It is not the same as the [tile set of Nels Anderson's game](../m/mah-jongg-nels-anderson-tile-set.md).

## How to recognise it

- `.til` or `.icn`, one tile: begins with `A6 05 2B 00 3B 00` and is 1,448 bytes long.
- `.tis`, a whole set: the same six bytes at offset 96, and between 63,920 and 63,968 bytes long.

Names other tools give it: `Mah Jongg -V-G-A-/Windows TileSet`, `Mah Jongg -V-G-A-/Windows Icon/Tile`, `deark: mjvga`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Separate tiles | 1989 or earlier | 44 files, `V00` to `V43`, and the colours in `PAL.CFG`. Early versions of the game call the tiles `.icn` | https://fileformats.archiveteam.org/wiki/Mah_Jongg_-V-G-A-_tile_set |
| `.tis` | 1989 | Everything in one file, from version 2.1 of the game | https://fileformats.archiveteam.org/wiki/Mah_Jongg_-V-G-A-_tile_set |

## What opens it

| Program | What it does |
|---|---|
| Mah Jongg -V-G-A- and Mah Jongg for Windows | the original programs |
| [deark](https://entropymine.com/deark/) | decodes both kinds. Single tiles need `PAL.CFG` as a second file, or get guessed colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the author.

- [The game on MobyGames](https://www.mobygames.com/game/70874/mah-jongg-v-g-a-/)

## Samples

- [MegaPack II](https://archive.org/details/megapack2) → megagames_1.zip → MISC/MJTILES/MJVGA*.ZIP
- [dexvert samples: mahJonggVGATileSet](https://sembiance.com/fileFormatSamples/image/mahJonggVGATileSet/)

## Original software

- Mah Jongg -V-G-A- [1.1](http://cd.textfiles.com/ccbgames1994/mahjongg/mjvga.zip), [2.0](http://cd.textfiles.com/ccbgames1994/mahjongg/mjvga20.zip), [2.1](http://cd.textfiles.com/ccbgames1994/mahjongg/mahvga21.zip), [2.2](http://cd.textfiles.com/ccbgames1994/mahjongg/mjvga22.zip) and [3.1](http://cd.textfiles.com/ccbgames1994/mahjongg/mjvga31.zip)
- [Mah Jongg for Windows 1.0](http://cd.textfiles.com/swheaven2/windows/mjvgawin.zip)

They often come with The Draftsman, a tile editor, and with tools that turn `.tis` into single tiles and back.

## Related formats

- [Mah Jongg (Nels Anderson) tile set](../m/mah-jongg-nels-anderson-tile-set.md): another game, another format

## Technical specification

From deark's source. A tile is 44×60 pixels in 16 colours, stored as four bit planes with rows of 6 bytes each. A short header comes before the pixels. A `.tis` file has a header of 96 bytes, which starts with a name, then 44 tiles, then the colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mah_Jongg_-V-G-A-_tile_set>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mah_Jongg_-V-G-A-_tile_set), CC0
- [deark: `modules/mahjong.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mahjong.c)
