---
id: source-2-vtex
name: "Source 2 texture"
also_known_as: ["VTEX_C", "compiled texture"]
kinds: ["texture"]
extensions: ["vtex_c"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Valve"]
first_released: "<=2015"
date_basis: "sourced limit: the first release of Source 2"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Source 2 texture

Textures of games made with Source 2, the second set of tools for games by Valve: Dota 2, Half-Life: Alyx, Counter-Strike 2 and others. The `_c` at the end of a name means "compiled": the file was made from an ordinary picture for the game.

## How to recognise it

There is no signature. The number at 4 is 12 (2 bytes), and the ending is `.vtex_c`. The first number is the length of the file without the pixels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.vpk` archives and shows common kinds of these textures |
| [Source 2 Viewer](https://github.com/ValveResourceFormat/ValveResourceFormat) | shows and saves all kinds; the project is also called ValveResourceFormat |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_VPK_VPK_VTEXC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VPK_VPK_VTEXC.java)
- Source 2 Viewer: [`Texture.cs`](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/ResourceTypes/Texture.cs)
- Source 2 Viewer: [`Resource.cs`](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/Resource.cs), the start of the file, and [`VTexFormat.cs`](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/Enums/VTexFormat.cs), the kinds of pixels

## Samples

None recorded yet.

## Original software

- [Dota 2](https://store.steampowered.com/app/570), Windows, Linux and macOS, free at Steam
- [Dota 2, copy of the test version of March 2023](https://archive.org/details/dota-2-beta-march-2023-backup)

## Related formats

- [Valve Texture Format](../v/valve-texture-format.md): the textures of the first Source

## Technical specification

Numbers have the low byte first.

**Start of the file.** It is the same for all compiled files of Source 2:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the file without the pixels |
| 4 | 2 | 12, the version of this header |
| 6 | 2 | version of the kind of file; 0 for very old textures |
| 8 | 4 | place of the list of blocks, counted from here; usually 8 |
| 12 | 4 | number of blocks |

The list has 12 bytes for each block: the kind in four letters, the place, counted from this number itself, and the length. The block `DATA` describes the texture. The pixels follow right after it.

**`DATA`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1, the version |
| 2 | 2 | flags |
| 4 | 16 | average colour, 4 floating-point numbers |
| 20 | 2 | width |
| 22 | 2 | height |
| 24 | 2 | depth |
| 26 | 1 | kind of pixels |
| 27 | 1 | number of sizes |
| 28 | 4 | size of the smallest picture to load first ("picmip 0") |
| 32 | 4 | place of the extra data, counted from here |
| 36 | 4 | number of extra data |

**Flags:** 1, 2, 4 no repeat in each of three directions; 8 no smaller sizes; 16 cube; 32 volume; 64 several pictures; 1024 virtual texture. In an old file (version 0) the block starts with width, height, depth, kind, number of sizes and "picmip 0". Then come 2 bytes for several samples per pixel, the flags times 16, and the average colour. Its numbers for the kinds of pixels are other ones.

**Extra data.** Three numbers of 4 bytes for each: kind, place (counted from this number) and length.

| Kind | Content |
|---|---|
| 1 | bits for older cards |
| 2 | sheet: the parts of a picture with several small ones, and how they follow as an animation |
| 3 | size of the part that is meant to be seen: 2 zero bytes, width, height |
| 4 | lengths of the packed sizes |
| 5 | light around a cube |

Kind 4 starts with the packing (0 none, 1 LZ4, 2 Zstandard), the place of the lengths, counted from this number, and how many there are. A size is packed only if its length there is smaller than its real one.

**Kinds of pixels:**

| Kind | Pixels |
|---|---|
| 1, 2 | DXT1, DXT5 |
| 3, 32, 33 | one channel, 8 bits |
| 4, 28 | RGBA, BGRA |
| 5, 6, 7 | 16 bits: one, two, four channels |
| 8, 9, 10 | the same with floating-point numbers of 16 bits |
| 11 to 14 | floating-point numbers of 32 bits: one to four channels |
| 15, 17 | a whole JPEG file |
| 16, 18 | a whole PNG file |
| 19, 20 | BC6H, BC7 |
| 21, 27 | BC5, BC4 |
| 22 | brightness and opacity, 8 bits each |
| 23 to 26 | ETC2 and EAC |
| 29, 30 | a whole WebP file |
| 31 | a whole number of 32 bits |

The smallest size comes first. In kinds 1, 2 and 19 to 27, except 22, the width and height of each size are filled up to a multiple of 4. A cube has its six sides together for each size. Some textures aren't meant to be seen as they are: colours may be stored as brightness and two differences (YCoCg), and directions of a surface with two channels instead of three. A block for the editor (`REDI` or `RED2`) tells which conversions were made.

## Open questions and notes

- Game Extractor takes the pixels from the end of the file and doesn't know packed sizes. It expects one fixed order of the blocks.

## Sources

- Date: <https://en.wikipedia.org/wiki/Source_2>
- [`Viewer_VPK_VPK_VTEXC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VPK_VPK_VTEXC.java)
- [`Texture.cs`](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/ResourceTypes/Texture.cs)
- [`Resource.cs`](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/Resource.cs)
- [`VTexFormat.cs`](https://github.com/ValveResourceFormat/ValveResourceFormat/blob/549c8410691e3cc44a6cd6258bbba7170b1e25bf/ValveResourceFormat/Resource/Enums/VTexFormat.cs)
