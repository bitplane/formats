---
id: shoot-em-up-construction-kit
name: "Shoot 'Em Up Construction Kit"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["a", "g"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Sensible Software"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Shoot 'Em Up Construction Kit"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["seuckSprite"]
opened_by: "open tool"
status: researched
needs: []
---

# Shoot 'Em Up Construction Kit

Sprites and character sets from the Shoot 'Em Up Construction Kit, a program for making shooting games. Sensible Software wrote it, and it came out in 1987.

## How to recognise it

`.a` files are 'sprite sheet' files and are exactly 8130 bytes long.

`.g` files are 'font' files.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.a` | sprites; always 8130 bytes |
| `.g` | a character set |

The program also came out for the Amiga and the Atari ST. Their files were not looked at.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the `.a` files; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [C64 Wiki Article on SEUCK](https://www.c64-wiki.com/wiki/S.E.U.C.K.)
- [SEUCK Games Collection #1](https://archive.org/details/seuckgames)
- [SEUCK Games Collection #2](https://archive.org/details/softwarelibrary_c64_games_seuck)

## Samples

- [dexvert samples: seuckSprite](https://sembiance.com/fileFormatSamples/image/seuckSprite/)
- [dexvert samples: seuckFont](https://sembiance.com/fileFormatSamples/font/seuckFont/)

## Original software

- [Shoot 'Em Up Construction Kit](https://archive.org/details/d64_Shoot_Em_Up_Construction_Kit_1987_Outlaw_Productions), Commodore 64, 1987, Outlaw Productions: disk
- [Shoot'em-Up Construction Kit](https://archive.org/details/uta_Shootem-Up_Construction_Kit_1989_Toolbox_3094), 1989, Toolbox: tape
- [Shoot'em-Up Construction Kit](https://archive.org/details/uta_Shootem-Up_Construction_Kit_1992_Gremlin_Graphics_GBH_6728), 1992, Gremlin Graphics: tape

## Related formats

None known.

## Technical specification

The `.a` file starts with `42 00`. Then come 127 C64 sprites of 64 bytes each: 63 bytes of pixels and one byte with the sprite's colour. A sprite is 24x21 pixels. Every two bits give one of four colours. From [RECOIL's `recoil.fu`, line 11448](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11448).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Shoot_'Em_Up_Construction_Kit>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Shoot_%27Em_Up_Construction_Kit), CC0
- [recoil: `recoil.fu` line 11448](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11448)
- <https://en.wikipedia.org/wiki/Shoot-'Em-Up_Construction_Kit>
