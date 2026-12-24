---
id: bullfrog-tab-sprites
name: "Bullfrog sprites (.dat and .tab)"
also_known_as: ["Bullfrog DAT/TAB", "Syndicate sprites", "Dungeon Keeper picture table", "Theme Hospital sprite table"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dat", "tab"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Bullfrog Productions"]
first_released: "<=1993"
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

# Bullfrog sprites (.dat and .tab)

A pair of files with the sprites and letters of a Bullfrog game. The `.tab` file is a table with the place and size of each picture; the `.dat` file has the pixels. The studio used the pair in Syndicate (1993), Magic Carpet, Hi-Octane, Syndicate Wars, Theme Hospital and Dungeon Keeper.

## How to recognise it

There is no signature. The two files have the same name, such as `MSPR-0.DAT` and `MSPR-0.TAB`. The size of the table is a multiple of 6, and its offsets grow and stay inside the `.dat` file.

Many of these files are packed with Rob Northen's compression. They then start with `RNC` and must be unpacked first.

## Versions and variants

| Game | Table | Pixels |
|---|---|---|
| Syndicate, map sprites (`HSPR-0`, `HPOINTER`) | 6 bytes for each entry | 16 colours, in blocks of 8 pixels |
| Syndicate, menu sprites and letters (`MSPR-0`, `MFNT-0`) | 6 bytes | bytes with runs of clear pixels |
| Syndicate Wars, Theme Hospital, Dungeon Keeper | 6 bytes | 256 colours, bytes with runs of clear pixels |
| Theme Hospital, some files | 6 bytes | 256 colours, with runs of colour as well |
| Hi-Octane | 8 bytes by the ModdingWiki: width and height have 2 bytes each | 256 colours, bytes with runs of clear pixels |
| Hi-Octane, `TMAPS` | 10 bytes, see below | plain bytes, each picture packed with RNC |
| Dungeon Keeper, animations | 16 bytes, see below | 256 colours, bytes with runs of clear pixels |
| KeeperFX, a fan version of Dungeon Keeper | 8 bytes in builds with its newer format: width and height have 2 bytes each | the same |

Hi-Octane also has a `.tab` file of another kind, for its textures: [Hi-Octane texture atlas](../h/hi-octane-texture-atlas.md). Populous: The Beginning puts the table and the pixels in one file: [Populous: The Beginning sprite bank (PSFB)](../p/populous-beginning-psfb.md).

The same games keep **raw pictures** in `.dat` files without a table: one byte for each pixel, no size and no palette. The sizes known are:

- Syndicate: `MCONSCR.DAT` one picture of 320x200, `MLOGOS.DAT` 40 of 32x32, `MMAPBLK.DAT` 50 of 64x44, `MMINLOGO.DAT` 40 of 16x16
- Hi-Octane: 320x200 and 640x480 for `oscr0-*.dat` and `onet0-*.dat`, 320x200 for `title.dat`, 256x256 for `sky0-*.dat`, 64x16384 for `textu0-*.dat`, 112x96 for `puzzle.dat`, 32x32 for `srch0-0.dat`

## What opens it

| Program | What it does |
|---|---|
| [FreeSynd](https://freesynd.sourceforge.io/) (a new engine for Syndicate) | loads both kinds of Syndicate sprites |
| [AnimView, part of CorsixTH](https://github.com/CorsixTH/CorsixTH) | shows and exports Theme Hospital sprites |
| [KeeperFX](https://github.com/dkfans/keeperfx) (a new version of Dungeon Keeper) | loads the sprites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libsyndicate manual](https://icculus.org/projects/libsyndicate/libsyndicate.pdf) (PDF, 2007): every file of Syndicate, with the sprites, their tables, the animations and the raw pictures
- [FreeSynd: file formats](https://freesynd.sourceforge.io/ff.php): Syndicate and Syndicate Wars
- [Theme Hospital format specification](https://github.com/CorsixTH/theme-hospital-spec/blob/35176b3ac8c51e886f1c5167c82fafa23c6d42f7/format-specification.md): sprites, animations, palettes and tables of shades
- [Dungeon Keeper Extras: Graphics Extraction](https://www.jonskeet.uk/dk/graphics.html): the tables, the pixels and the palette
- [ModdingWiki: Hi Octane](https://moddingwiki.shikadi.net/wiki/Hi_Octane)
- Source: FreeSynd's [`sprite.cpp`](https://github.com/videogamepreservation/freesynd/blob/fa08136b239dbcbb0370a73ef7df4420d3834513/freesynd/branches/rework-actions/src/gfx/sprite.cpp); CorsixTH's [`th.cpp`](https://github.com/CorsixTH/CorsixTH/blob/36dd36fc602ad91302edd02927bd5acf70ad59d1/AnimView/th.cpp); KeeperFX's [`spritesheet.cpp`](https://github.com/dkfans/keeperfx/blob/b32add75bd5b40a47391487a3541037fbd621d17/src/spritesheet.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Syndicate map tiles (HBLK01.DAT)](../s/syndicate-map-tiles.md), [Syndicate fonts (HFNT01.DAT, HREQ.DAT)](../s/syndicate-fonts.md): other graphics of Syndicate
- [Populous: The Beginning sprite bank (PSFB)](../p/populous-beginning-psfb.md): the later form in one file
- [Raw bitmap](../r/raw-bitmap.md): pictures without any header

## Technical specification

Numbers have their low byte first.

**Table (`.tab`), 6 bytes for each picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the picture in the `.dat` file |
| 4 | 1 | width |
| 5 | 1 | height |

The number of pictures is the size of the table divided by 6. Some entries have a size of 0.

**Start of the `.dat` file.** Its first 2 bytes are the number of entries in the table, by the Dungeon Keeper page. In Syndicate they are 0 when the sprites are stored in blocks.

**Bytes with runs of clear pixels.** Every row is stored on its own. Read a byte with a sign:

- 1 to 127: that many pixels follow, one byte each
- -1 to -128: that many pixels are clear
- 0: end of the row; what is left of it is clear

**Runs of colour as well (Theme Hospital).** Read a byte without a sign:

| Value | Meaning |
|---|---|
| 0 | end of the row |
| 1 to 63 | that many pixels follow |
| 64 to 127 | the next byte is a colour; repeat it value - 60 times |
| 128 to 191 | value - 128 clear pixels |
| 192 to 254 | the next byte is a colour; repeat it value - 124 times |
| 255 | the next byte is a count and the one after it a colour |

Nothing in the file says which of the two ways it uses.

**Blocks of 8 pixels (Syndicate).** A row is made of blocks of 5 bytes, and its width is rounded up to a multiple of 8. In each byte the highest bit is the pixel on the left. The first byte marks the clear pixels with 1. The next four hold bits 0, 1, 2 and 3 of the colours.

**Order of the rows.** In Theme Hospital the first row stored is the top one. For Syndicate the sources disagree: FreeSynd's page on file formats says that the first row is the bottom one, there and in Syndicate Wars, but its later source, which plays Syndicate, takes it as the top one. The Dungeon Keeper page doesn't say.

**Palette.** A separate file has 256 colours of 3 bytes: red, green, blue, each 0 to 63. In Syndicate only 16 of them count for the graphics with 16 colours.

**Other tables**

Dungeon Keeper, animations, 16 bytes for each frame: place (4 bytes), width (1), height (1), number of the animation (4), place of the frame within the animation across (1) and down (1), origin across (2) and down (2).

Hi-Octane, `TMAPS.TAB`, 10 bytes: size when unpacked (4), place (4), a number that may be a type (2). There is one entry more than there are pictures. An unpacked picture starts with 2 unknown bytes, its width (1) and its height (1).

**How sprites make up a figure.** In Syndicate and Theme Hospital a frame is a list of sprites, each with an offset and marks for mirroring. The lists are in other files: `HSTA-0.ANI`, `HFRA-0.ANI` and `HELE-0.ANI` in Syndicate. The two documents above describe them. In `HELE-0.ANI` FreeSynd's source divides the number of the sprite by 6, since it is a place in the table and not a number, as the manual says.

## Open questions and notes

- The ModdingWiki's table for Hi-Octane has 8 bytes for each entry. All other sources give 6. This should be checked with a real file.
- At least one picture of Theme Hospital has rows longer than its width. The game carries on in the next row.

## Sources

- [Wikipedia: Syndicate](https://en.wikipedia.org/wiki/Syndicate_%281993_video_game%29) (2 July 1993)
- [libsyndicate manual](https://icculus.org/projects/libsyndicate/libsyndicate.pdf)
- [FreeSynd: file formats](https://freesynd.sourceforge.io/ff.php)
- [Theme Hospital format specification](https://github.com/CorsixTH/theme-hospital-spec/blob/35176b3ac8c51e886f1c5167c82fafa23c6d42f7/format-specification.md)
- [Dungeon Keeper Extras: Graphics Extraction](https://www.jonskeet.uk/dk/graphics.html)
- [ModdingWiki: Hi Octane](https://moddingwiki.shikadi.net/wiki/Hi_Octane)
- [`sprite.cpp`](https://github.com/videogamepreservation/freesynd/blob/fa08136b239dbcbb0370a73ef7df4420d3834513/freesynd/branches/rework-actions/src/gfx/sprite.cpp)
- [`th.cpp`](https://github.com/CorsixTH/CorsixTH/blob/36dd36fc602ad91302edd02927bd5acf70ad59d1/AnimView/th.cpp)
- [`spritesheet.cpp`](https://github.com/dkfans/keeperfx/blob/b32add75bd5b40a47391487a3541037fbd621d17/src/spritesheet.cpp)
