---
id: gamecube-memory-card-save
name: "GameCube memory card save (GCI)"
also_known_as: ["GCI"]
kinds: ["raster", "icon or cursor", "animation"]
extensions: ["gci", "gcs", "sav"]
mime_types: []
platforms: ["GameCube"]
developers: ["Nintendo"]
first_released: ">=2001"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GameCube memory card save (GCI)

A single save of the Nintendo GameCube, copied from a memory card to a computer. Besides the data of the game it holds what the console's own menu shows: a small banner and an icon with up to eight frames.

## How to recognise it

There is no signature. The file is a directory entry of 64 bytes and then whole blocks of 8,192 bytes; their number is in the word at 38h, and the word at 3Ah is FFFF.

## Versions and variants

Two other forms put a header of their own in front of the directory entry: `.gcs` of the GameShark (110h bytes, starts with `GCSAVE`) and `.sav` of the MaxDrive (80h bytes, starts with `DATELGC_SAVE`). In the MaxDrive form the bytes at 06h and 07h and those of every word from 2Ch to 3Fh are exchanged.

## What opens it

| Program | What it does |
|---|---|
| [ROM Properties Page shell extension](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/GameCubeSave.cpp) | shows banner and moving icon |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/gamecube/banner.rs) | shows the banner, or the first icon |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ROM Properties: gcn_card.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/gcn_card.h): the directory entry
- [retro-image: banner.rs](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/gamecube/banner.rs): notes on what was checked with real saves

## Samples

- [GameCube 100% saves](https://archive.org/details/gamecube-100-saves-verified): 2025, many ZIP files with saves, for example `Super Mario Sunshine (Gamecube)(Verified).zip` with `super_mario_sunshine_usa.gci` (57,408 bytes) and `Pokemon XD Gale Of Darkness (Gamecube)(Verified).zip` with `pokemon_xd_gale_of_darkness_usa.gci` (352,320 bytes)
- [Test file of fillyfoal](https://github.com/tibordp/fillyfoal/blob/871ea91c148e1e3a0359e65cd876be4d893e6067/tests/fixtures/synthetic/gci/melee.gci): `melee.gci` (8,256 bytes), made up for a test

## Original software

The games of the console write the saves themselves; an example is this demo disc:

- [P.N.03, European demo disc](https://archive.org/details/dpnp-08): 5 August 2003, `DPNP08.iso` (1,459,978,240 bytes)

## Related formats

- [GameCube disc banner (BNR1, BNR2)](../g/gamecube-disc-banner.md): the banner on the disc
- [Wii save banner (WIBN)](../n/nintendo-wii-save-banner.md): what the Wii uses

## Technical specification

Numbers have the high byte first.

| Offset | Size | Content |
|---|---|---|
| 00h | 4 + 2 | code of the game and of the company |
| 06h | 1 | FF |
| 07h | 1 | bits 0 and 1: banner (0 none, 1 with palette, 2 in 16-bit colour); bit 2: the icon runs forwards and then backwards |
| 08h | 32 | file name |
| 28h | 4 | time of the last change, in seconds since the start of 2000 |
| 2Ch | 4 | place of the pictures, counted from the end of this entry; FFFFFFFF for none |
| 30h | 2 | kind of each icon, two bits each, the first icon in the lowest bits |
| 32h | 2 | how long each icon is shown, two bits each: 0 ends the animation, 1, 2 and 3 stand for 4, 8 and 12 frames |
| 34h | 1 | permissions |
| 35h | 1 | how often the file was copied |
| 36h | 2 | first block on the card |
| 38h | 2 | number of blocks |
| 3Ah | 2 | FFFF |
| 3Ch | 4 | place of the two comment texts |

The pictures follow each other without gaps, first the banner, then the icons:

- **Banner**, 96 by 32 pixels. Kind 1: 3,072 bytes, one for each pixel, then a palette of 256 colours (512 bytes). Kind 2: 6,144 bytes of 16-bit colours.
- **Icons**, 32 by 32 pixels. Kind 0: no picture. Kind 1: 1,024 bytes; all icons of this kind share one palette, which comes after the last icon. Kind 2: 2,048 bytes of 16-bit colours. Kind 3: 1,024 bytes and then its own palette of 512 bytes.

The colours are the console's RGB5A3: with the top bit set, 5 bits each of red, green and blue; with it clear, 3 bits of opacity and 4 bits each of red, green and blue. Pixels lie in small tiles, as in all pictures of this console: 8 by 4 pixels with one byte per pixel, 4 by 4 with two.

## Open questions and notes

The notes of retro-image say that an older description, "Yet Another GameCube Documentation", calls the colours RGB5A1 in its table but describes RGB5A3 in a footnote, and that real files need RGB5A3.

## Sources

- Date: <https://en.wikipedia.org/wiki/GameCube>
- [ROM Properties: gcn_card.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/gcn_card.h)
- [retro-image: banner.rs](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/gamecube/banner.rs)
- [Nintendo GameCube Memory Card Guidelines, version 2.1](https://archive.org/details/gamecube-memory-card-guidelines), dated 17 January 2002: rules of Nintendo for the makers of games
