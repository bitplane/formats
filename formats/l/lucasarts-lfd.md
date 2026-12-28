---
id: lucasarts-lfd
name: "LucasArts LFD"
also_known_as: ["LFD", "Landru", "DELT", "ANIM", "FILM", "PANL"]
kinds: ["animation", "game graphics, sprite or bitmap font", "raster"]
extensions: ["lfd", "pnl"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["LucasArts", "Totally Games"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the first game known to use it"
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

# LucasArts LFD

Holds pictures, animations, fonts, palettes and sounds for the menus and cutscenes of Star Wars: X-Wing, TIE Fighter and Dark Forces. A cutscene is not a finished film: a script in the file says which picture is where, and when. The program part that plays it was called Landru.

## How to recognise it

Most files start with `RMAP`, followed by the name `resource`. A file can also start with one of the other names in the table below.

## Versions and variants

| Name | Holds |
|---|---|
| `RMAP` | list of everything in the file |
| `DELT` | one picture |
| `ANIM` | several `DELT` pictures |
| `PLTT` | a palette, or part of one |
| `FILM` | the script of a scene |
| `FONT` | a bitmap font |
| `PANL` | cockpit pictures. In files of their own they end in `.pnl` |
| `MASK` | which parts of a cockpit picture are windows |
| `XACT` | backgrounds and explosions, in the format of the games' `.act` files |
| `VOIC`, `BLAS`, `GMID`, `TEXT` and others | sound, music, text |

Tools for Dark Forces save single parts with the endings `.dlt`, `.anm` and `.flm`. The games have no such files.

## What opens it

| Program | What it does |
|---|---|
| [The Force Engine](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_DarkForces/Landru/cutscene_film.cpp) | a free version of Dark Forces that plays the scenes |
| [LfdReader](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/LfdFile.cs) | a library that reads and writes the parts for X-Wing and TIE Fighter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- LfdReader, with a description in each file: [`Delt.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Delt.cs), [`Anim.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Anim.cs), [`Pltt.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Pltt.cs), [`Font.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Font.cs), [`Panl.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Panl.cs), [`Mask.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Mask.cs) and [`LFD_General.txt`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/format/LFD_General.txt)
- DF Specs, by players of Dark Forces: [LFD](https://bitcores.neocities.org/df_specs/s_lfd.htm), [DELT](https://bitcores.neocities.org/df_specs/s_delt.htm), [ANIM](https://bitcores.neocities.org/df_specs/s_anim.htm), [FILM](https://bitcores.neocities.org/df_specs/s_film.htm)
- The Force Engine: [`lfdArchive.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Archive/lfdArchive.cpp), [`ldraw.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_DarkForces/Landru/ldraw.cpp) for the packing, [`lpalette.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_DarkForces/Landru/lpalette.cpp), [`lfont.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_DarkForces/Landru/lfont.cpp), [`cutscene_film.h`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_DarkForces/Landru/cutscene_film.h)
- [MultimediaWiki, Star Wars Dark Forces LFD](https://wiki.multimedia.cx/index.php/Star_Wars_Dark_Forces_LFD): an overview

## Samples

- [Dark Forces, demo](https://archive.org/details/dfdemo_g): `dfdemo_g.zip` has `DFBRIEF.LFD`, `MENU.LFD` and `STANDARD.LFD`
- [Dark Forces, demo with three levels](https://archive.org/details/LucasArts_Dark_Forces_3-levels_Playable_Demo_MSDOS_1996_Eng): `.LFD` files in the folder `DARK/LFD` of the disc image

## Original software

- [Star Wars: Dark Forces, demo](https://archive.org/details/dfdemo_g) (LucasArts, 1995, DOS): the German edition
- [Dark Forces, demo with three levels](https://archive.org/details/LucasArts_Dark_Forces_3-levels_Playable_Demo_MSDOS_1996_Eng) (DOS)
- [Star Wars: Dark Forces](https://archive.org/details/LucasArts_Star_Wars_Dark_Forces_MSDOS_1995_Eng) (1995, DOS)
- [Star Wars: X-Wing, Collector's CD-ROM](https://archive.org/details/StarWarsXWingCollectorsCDROMUSA) (1994, DOS)
- [X-Wing: Imperial Pursuit](https://archive.org/details/001830-XWingImperialPursuit) (1993, DOS)
- [Star Wars: TIE Fighter](https://archive.org/details/star-wars-tie-fighter-1994) (1994, DOS): floppy disks
- [Star Wars: TIE Fighter, Collector's CD-ROM](https://archive.org/details/Star_Wars_Tie_Fighter_Collectors_CD-ROM_2062130_Macintosh_LucasArts) (Macintosh)

None of them was opened for this page.

## Related formats

[Dark Forces BM](../d/dark-forces-bm.md) and [Dark Forces WAX sprite](../d/dark-forces-wax.md) are the textures and sprites of the 3D world in Dark Forces. The later X-Wing games keep backdrops and explosions as [ACT images](../x/x-wing-act.md), in files of their own or as the part `XACT`.

## Technical specification

Numbers have the low byte first, and 2 bytes unless something else is said.

**File.** Each part has a header of 16 bytes: the name of its kind (4 characters), its own name (8 characters) and the length of what follows, in 4 bytes. The content of `RMAP` is a copy of the headers of all other parts, in order.

**DELT.** It starts with left, top, right and bottom of the picture. The width is right − left + 1, the height bottom − top + 1. Then come runs of pixels, each with a head of 6 bytes:

| Offset | Meaning |
|---|---|
| 0 | bit 0: 1 when packed. The bits above it are the number of pixels. The whole number is 0 at the end of the picture |
| 2 | x of the first pixel |
| 4 | y |

A run is a piece of one row, and a row may have several. Pixels in no run are transparent. Without packing there is a palette number for each pixel. With packing there are steps until the number of pixels is reached. Bit 0 of the first byte of a step tells what follows, the other bits are a count:

- bit 0 is 0: that many palette numbers follow
- bit 0 is 1: one palette number follows, which is repeated that many times

**ANIM.** The number of pictures, then for each its length in 4 bytes and a complete `DELT`. A length of 0 is an empty picture.

**PLTT.** One byte each for the first and the last colour. Then red, green and blue for each colour from the first to the last, included, with 0 to 255. After them there may be one byte with the number of colour ranges that turn during the game. Each range has a 2-byte number for the speed, and a byte each for its first and last colour. The speed divides 0x1333, and the result is the number of steps to wait. A scene can put several palettes on top of each other.

**FONT.**

| Offset | Meaning |
|---|---|
| 0 | first character, mostly 32 |
| 2 | number of characters |
| 4 | bits in a row, a multiple of 8 |
| 6 | height in rows |
| 8 | row on which the letters stand, counted from 0 |
| 10 | 0. The Force Engine calls it a flag for colour |
| 12 | width of each character in pixels, one byte each |

The bits of the characters follow, each with height × bits in a row / 8 bytes. The highest bit is on the left, 1 is drawn.

**FILM.** It starts with 4, the length in clock ticks and the number of objects. An object has a kind (4 characters), a name (8 characters), its length in 4 bytes, a number for the group, the number of commands, and the length of the commands. That length is 22 less than the first one. The groups are 2 for the view, 3 for pictures, 4 for palettes and 5 for sounds. After the last object comes a block of the kind `END` with the group 1, which the number of objects doesn't include.

A command has its length in bytes, a number, and values with 2 bytes each. The length includes the first 4 bytes.

| Command | Values | Meaning |
|---|---|---|
| 2 | | end of the object |
| 3 | time | do the next commands at this tick |
| 4 | x, y, 0, 0 | place |
| 5 | x, y, 0, 0 | speed |
| 6 | layer | lower numbers are in front |
| 7 | number, part | show this picture of an `ANIM` |
| 8 | 1, 0 or −1, part | play forwards, stop, play backwards |
| 9, 10 | number | signal for the game |
| 11 | left, top, right, bottom | only draw inside this frame |
| 12 | left, top, right, bottom | speed of that frame |
| 13 | 0 or 1 | hide or show. Everything is hidden at the start |
| 14 | two values, 0 or 1 | mirror left to right, top to bottom |
| 15 | 0 | use this palette |
| 16 | first and last colour, red, green, blue, one byte each | set a colour in the palette |
| 17 | | use the normal palette |
| 18 | how, colours | fade or cut |
| 19 to 28 | | sound |

**PANL.** There is no size. Pixels go from left to right, and the rows from the top down. The end of a row is FE, the end of a picture FF.

| Bytes | Meaning |
|---|---|
| FD, count, colour | the colour count + 1 times |
| FC, colour, count | count + 1 pixels that take turns between the colour and the colour + 1 |
| any smaller | the lowest two bits are the count, the other six the colour. Drawn count + 1 times |

**MASK.** Each row starts with FF when its first pixel is solid, or 01 when it is a window. Then come lengths that take turns between the two. A length of 0 stands for 256 and is always followed by another length that is added to it. The size of the picture must be known. `Mask.cs` describes special cases for wide pictures.

## Open questions and notes

- LfdReader has seen the byte FB in the related `.act` format, where it shifts the colour. It hasn't seen it in `PANL`.
- Command 12 moves the picture's place according to LfdReader. The Force Engine takes it as the speed of the frame set by command 11.
- MultimediaWiki doesn't mention the changing colours after the palette, and the other two sources do.
- DF Specs says of the third and fourth number of `DELT` that they are the size minus 1. LfdReader and Landru's own drawing code treat them as the right and bottom edge. Both are the same as long as left and top are 0.

## Sources

- Date: [Wikipedia, Star Wars: X-Wing](https://en.wikipedia.org/wiki/Star_Wars:_X-Wing_(video_game)): the game came out in 1993. The format is at least as old
- [`Delt.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Delt.cs)
- [`Anim.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Anim.cs)
- [`Pltt.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Pltt.cs)
- [`Font.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Font.cs)
- [`Panl.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Panl.cs)
- [`Mask.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Mask.cs)
- [`LFD_General.txt`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/format/LFD_General.txt)
- [LFD](https://bitcores.neocities.org/df_specs/s_lfd.htm)
- [DELT](https://bitcores.neocities.org/df_specs/s_delt.htm)
- [ANIM](https://bitcores.neocities.org/df_specs/s_anim.htm)
- [FILM](https://bitcores.neocities.org/df_specs/s_film.htm)
- [`lfdArchive.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Archive/lfdArchive.cpp)
- [`ldraw.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_DarkForces/Landru/ldraw.cpp)
- [`lpalette.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_DarkForces/Landru/lpalette.cpp)
- [`lfont.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_DarkForces/Landru/lfont.cpp)
- [`cutscene_film.h`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_DarkForces/Landru/cutscene_film.h)
- [MultimediaWiki, Star Wars Dark Forces LFD](https://wiki.multimedia.cx/index.php/Star_Wars_Dark_Forces_LFD)
