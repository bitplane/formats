---
id: nintendo-ds-banner
name: "Nintendo DS banner"
also_known_as: ["DS cartridge icon", "banner.bin", "banner.sav"]
kinds: ["raster", "icon or cursor", "animation"]
extensions: ["bnr", "bin", "sav"]
mime_types: []
platforms: ["Nintendo DS", "Nintendo DSi"]
developers: ["Nintendo"]
first_released: ">=2004"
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

# Nintendo DS banner

The icon and the titles that a Nintendo DS shows for a game. The banner is a block inside every game's ROM; tools take it out as a file of its own. Banners made for the DSi can have a moving icon as well.

## How to recognise it

There is no signature. The first word is the version (1, 2, 3 or 0103h), and the word at 02h is a checksum over the bytes 20h to 83Fh.

## Versions and variants

| Version | Size | What is new |
|---|---|---|
| 0001h | 840h | icon and six titles |
| 0002h | 940h | Chinese title |
| 0003h | A40h | Korean title |
| 0103h | 23C0h | moving icon for the DSi |

Some DSi programs also write a file `banner.sav` of 4000h bytes, which replaces the icon, for example to show how far a game has got. It has version 0103h, a checksum at 08h over 20h to 119Fh, the eight pictures at 20h, their palettes at 1020h and the order of the frames at 1120h, but no titles.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/Bnr.cs) | reads and writes the banner as a file |
| [ROM Properties Page shell extension](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Handheld/NintendoDS.cpp) | shows the icon of a ROM, also the moving one |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/nintendo_ds/banner.rs) | shows the icon of a ROM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Martin Korth, "GBATEK"](https://problemkaputt.de/gbatek.htm): the chapter "DS Cartridge Icon/Title"
- [ROM Properties: nds_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Handheld/nds_structs.h): the structure

## Samples

- [MoonShell 2.10](https://archive.org/details/Moonshell-V2_10): a program by users, with `.nds` files such as `moonshl2.nds`. Every such file has room for a banner

## Original software

- [New Super Mario Bros.](https://archive.org/details/new-super-mario-bros._202408) (Nintendo, 2006, Nintendo DS)
- [Picross 3D, demo](https://archive.org/details/picross-3-d-y-6-ue-01-00) (Nintendo, Nintendo DS), American
- [Nintendo DS SDK](https://archive.org/details/NintendoDSSDK), with `TWL_Banner_Viewer_1_0_2_0.zip`: tools that Nintendo gave to makers of games but did not publish

None of them was opened for this page.

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the graphics inside the games
- [Nintendo 3DS icon file (SMDH)](../n/nintendo-3ds-smdh.md): what the 3DS uses

## Technical specification

Numbers have the low byte first.

| Offset | Size | Content |
|---|---|---|
| 0000h | 2 | version |
| 0002h | 4 × 2 | checksums over 20h to 83Fh, 20h to 93Fh, 20h to A3Fh and 1240h to 23BFh; those that a version doesn't have are 0 |
| 000Ah | 22 | reserved |
| 0020h | 512 | icon |
| 0220h | 32 | palette |
| 0240h | 256 each | titles in UTF-16: Japanese, English, French, German, Italian, Spanish, then Chinese and Korean |
| 0A40h | 2,048 | zeros |
| 1240h | 8 × 512 | pictures of the moving icon |
| 2240h | 8 × 32 | their palettes |
| 2340h | 64 × 2 | order of the frames |

An icon has 32 by 32 pixels of 4 bits. It is made of 4 by 4 tiles of 8 by 8 pixels, left to right and top to bottom; in a byte the low half is the left pixel. A palette has 16 colours of 5 bits each, red in the lowest bits; colour 0 is transparent.

A word in the order of the frames: bits 0 to 7 the time in sixtieths of a second, 8 to 10 the picture, 11 to 13 the palette, bit 14 mirrored left to right, bit 15 upside down. A word of 0 ends the list.

## Open questions and notes

The low half of a byte as the left pixel is not in GBATEK; retro-image's notes say that it was found with real banners.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_DS>
- [Martin Korth, "GBATEK"](https://problemkaputt.de/gbatek.htm)
- [ROM Properties: nds_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Handheld/nds_structs.h)
