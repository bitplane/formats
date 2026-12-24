---
id: mah-jongg-nels-anderson-tile-set
name: "Mah Jongg (Nels Anderson) tile set"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["til"]
mime_types: []
platforms: ["DOS"]
developers: ["Nels Anderson"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Mah Jongg (Nels Anderson) tile set"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mahJonggTileSet"]
opened_by: "open tool"
status: researched
needs: []
---

# Mah Jongg (Nels Anderson) tile set

Pictures of the tiles for Mah Jongg, a DOS solitaire game by Nels Anderson. The game comes with a tile editor, and many players made and shared their own sets. The game Tile Match by the same author uses the files too. The game [Mah Jongg -V-G-A-](../m/mah-jongg-v-g-a-tile-set.md) has a different format with the same extension.

## How to recognise it

There is no signature. Files are usually exactly 33,600 bytes long, and nearly always a multiple of 800. Files of up to 48,000 bytes (60 tiles) are known. The extension is `.til`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Mah Jongg 3.3 | 22 March 1990 | First version with tile set files | https://fileformats.archiveteam.org/wiki/Mah_Jongg_(Nels_Anderson)_tile_set |

The tile editor also uses files with a single tile.

## What opens it

| Program | What it does |
|---|---|
| Mah Jongg, Tile Match and Tile Maker | the original programs |
| [deark](https://entropymine.com/deark/) | draws all tiles on one sheet |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the author. The layout below comes from the ArchiveTeam wiki.

## Samples

- [MegaPack II](https://archive.org/details/megapack2) → megagames_1.zip → MISC/MJTILES/... (the .TIL files)
- [Discmaster search (incomplete)](https://discmaster.textfiles.com/search?extension=til&sizeMin=33600&sizeMax=33601&sortBy=b3sum&showItemName=showItemName)
- [dexvert samples: mahJonggTileSet](https://sembiance.com/fileFormatSamples/image/mahJonggTileSet/)

## Original software

- [Mah Jongg 3.3](http://cd.textfiles.com/megarom1/GRAPHICS/MJONGG33.ZIP) (1990), with tiles in a self-extracting `TILES.COM`
- [Mah Jongg 4.2](http://cd.textfiles.com/psl/pslv2nv11/DOS/GAMES/MAHJNG42.ZIP) (1994), also [on archive.org](https://archive.org/details/MahJongg)
- Tile Match [1.0](http://cd.textfiles.com/nightowl/nopv08/005A/TMATCH10.ZIP) and [1.2](http://cd.textfiles.com/nightowl/nogames3/010a/tmatch12.zip)

Tile Maker, the editor that writes these files, usually comes with both games.

## Related formats

- [Mah Jongg -V-G-A- tile set](../m/mah-jongg-v-g-a-tile-set.md): another game, another format

## Technical specification

The file is a row of tiles, normally 42. Each has 40×40 pixels in 16 colours and takes 800 bytes: two pixels per byte, the left one in the high half, 20 bytes per row. The colours are fixed and are not in the file. They are nearly those of the PC, but deark has 2 as `005500`, 8 as `555555`, 10 as `00AA00`, 9 as `5555FF`, and 11 to 15 without any `55`.

The first 21 or 22 bytes can hold a name instead of pixels. This seems to be so when the first byte is not 0, but some files break the rule. The programs then draw the replaced pixels as 0. The editor and Tile Match count 21 bytes, while Mah Jongg counts 22 and ignores the last.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mah_Jongg_(Nels_Anderson)_tile_set>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mah_Jongg_(Nels_Anderson)_tile_set), CC0
- [deark: `modules/mahjong.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mahjong.c)
