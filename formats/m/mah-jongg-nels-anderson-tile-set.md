---
id: mah-jongg-nels-anderson-tile-set
name: "Mah Jongg (Nels Anderson) tile set"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["til"]
mime_types: []
platforms: []
developers: []
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Mah Jongg (Nels Anderson) tile set"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mahJonggTileSet"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Mah Jongg (Nels Anderson) tile set

Mah Jongg is a computer version of the tile game Mahjong solitaire. It was developed by Nels Anderson. It runs on DOS. (Note that there are several different accepted spellings of Mahjong.)

Starting with v3.3, it has a .TIL tile set format, containing graphics. It also includes a tile editor. Many custom tile sets have been made and shared.

A single-tile version of TIL format also exists, used by the editor.

The format is also supported by the game Tile Match, by the same author.

Compare to [Mah Jongg -V-G-A- tile set](../m/mah-jongg-v-g-a-tile-set.md).

## How to recognise it

Identification of a TIL file from its contents is not impossible to do reasonably well. But it is not easy.

Files are usually (but not always) exactly 33600 bytes in size. Failing that, they're usually (but not always) at least a multiple of 800 bytes in size. File sizes up to 48000 bytes (60 tiles) have been observed.

There's more that can be done. Consider that the images include the edges of the tiles, which usually follow a predictable pattern. A full investigation is beyond the scope of this article.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: draws every tile on one sheet with a fixed 16-colour palette |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Mah Jongg by Nels Anderson
  - v2.0 (1987-09-09): [mahjong3.zip](http://cd.textfiles.com/gigabytesw/010b/mahjong3.zip) (for reference; does not support TIL format)
  - v3.3 (1990-03-22): [MJONGG33.ZIP](http://cd.textfiles.com/megarom1/GRAPHICS/MJONGG33.ZIP) (Note the TILES.COM self-extracting archive.)
  - v4.2 (1994-09-01)
    - [MAHJNG42.ZIP](http://cd.textfiles.com/psl/pslv2nv11/DOS/GAMES/MAHJNG42.ZIP)
    - [At Internet Archive](https://archive.org/details/MahJongg)
- Tile Match
  - [v1.0](http://cd.textfiles.com/nightowl/nopv08/005A/TMATCH10.ZIP)
  - [v1.2](http://cd.textfiles.com/nightowl/nogames3/010a/tmatch12.zip)
- Tile Maker - Usually included with Mah Jongg and Tile Match.
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Mahjong solitaire](https://en.wikipedia.org/wiki/Mahjong_solitaire)

## Samples

- [MegaPack II](https://archive.org/details/megapack2) → megagames_1.zip → MISC/MJTILES/... (the .TIL files)
- [Discmaster search (incomplete)](https://discmaster.textfiles.com/search?extension=til&sizeMin=33600&sizeMax=33601&sortBy=b3sum&showItemName=showItemName)
- [dexvert samples: mahJonggTileSet](https://sembiance.com/fileFormatSamples/image/mahJonggTileSet/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

TIL is a seemingly simple uncompressed format, consisting entirely of a sequence of 800-byte 40x40-pixel tile images. There are normally 42 such images. The images use a predefined 16-color palette, not contained in the file.

A complication is that the first 21-ish bytes of the file are overloaded. They may be graphical data, or they may be a "name" field, possibly depending on whether the first byte of the file is 0.

Technical minutiae: The tile editor, and the Tile Match game, think the name field is 21 bytes in size. The Mah Jongg game thinks it's 22 bytes, with the last byte ignored. If the field is deemed to be present, bytes replaced by it are rendered graphically as if they were 0. Pathological files exist whose first byte is not 0, but which are not intended to have a name field.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mah_Jongg_(Nels_Anderson)_tile_set>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mah_Jongg_(Nels_Anderson)_tile_set), CC0
- [deark: `modules/mahjong.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mahjong.c)
