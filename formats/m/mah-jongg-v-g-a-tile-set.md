---
id: mah-jongg-v-g-a-tile-set
name: "Mah Jongg -V-G-A- tile set"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tis", "til", "icn", "cfg"]
mime_types: []
platforms: []
developers: []
first_released: "<=1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Mah Jongg -V-G-A- tile set"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mahJonggVGATileSet"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Mah Jongg -V-G-A- tile set

This article describes the tile set graphics formats associated with Mah Jongg VGA (stylized as Mah Jongg -V-G-A-, and sometimes abbreviated MJVGA), a Mahjong solitaire game for DOS by Ron Balewski. (Note that there are several different accepted spellings of Mahjong.)

A tile set may consist of a single .TIS file (supported by v2.1+), or it may be broken down into 44 .TIL files (named V00.TIL to V43.TIL) and one PAL.CFG file.

Early versions of the game use extension .ICN for the TIL files. It is the same format.

TIS format is also supported by Mah Jongg for Windows (sometimes abbreviated MJ/Windows or MJWIN), by the same author.

Compare to [Mah Jongg (Nels Anderson) tile set](../m/mah-jongg-nels-anderson-tile-set.md).

## How to recognise it

TIL files seem to always start with the same 6 bytes: `a6 05 2b 00 3b 00`. They are exactly 1448 bytes in size.

A TIS file consists of a 96-byte header, followed by a sequence of 44 embedded TIL files, followed by a variable-sized palette. So, bytes `a6 05 2b 00 3b 00` appears at offset 96. Given the structure of the palette, the total file size should be from 63920 to 63968 bytes.

Names other tools give it: `Mah Jongg -V-G-A-/Windows TileSet`, `Mah Jongg -V-G-A-/Windows Icon/Tile`, `deark: mjvga`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: palette from the file, from pal.cfg, or a built-in guess |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Utilities often included with the software:
- The Draftsman, a tile set editor
- VIEWSET.EXE, a pattern set viewer
- UNPAKTIL.COM/PAKTIL.COM, utilities to convert from TIS to TIL and vice versa

Official software:
- Mah Jongg -V-G-A-
  - [v1.1](http://cd.textfiles.com/ccbgames1994/mahjongg/mjvga.zip)
  - [v2.0](http://cd.textfiles.com/ccbgames1994/mahjongg/mjvga20.zip)
  - [v2.1](http://cd.textfiles.com/ccbgames1994/mahjongg/mahvga21.zip)
  - [v2.2](http://cd.textfiles.com/ccbgames1994/mahjongg/mjvga22.zip)
  - [v3.1](http://cd.textfiles.com/ccbgames1994/mahjongg/mjvga31.zip)
- [Mah Jongg for Windows, v1.0](http://cd.textfiles.com/swheaven2/windows/mjvgawin.zip) (for Windows 3.x)

Other:
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Mah Jongg -V-G-A-](https://www.mobygames.com/game/70874/mah-jongg-v-g-a-/) at MobyGames

- [Mahjong solitaire](https://en.wikipedia.org/wiki/Mahjong_solitaire)

## Samples

- [MegaPack II](https://archive.org/details/megapack2) → megagames_1.zip → MISC/MJTILES/MJVGA*.ZIP
- [dexvert samples: mahJonggVGATileSet](https://sembiance.com/fileFormatSamples/image/mahJonggVGATileSet/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mah_Jongg_-V-G-A-_tile_set>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mah_Jongg_-V-G-A-_tile_set), CC0
- [deark: `modules/mahjong.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mahjong.c)
