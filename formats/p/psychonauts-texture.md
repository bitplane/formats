---
id: psychonauts-texture
name: "Psychonauts texture"
also_known_as: ["1TX", "XT1"]
kinds: ["raster", "texture", "animation"]
extensions: ["1tx", "ppf"]
mime_types: []
platforms: ["Windows"]
developers: ["Double Fine Productions"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Psychonauts texture

Textures of the game Psychonauts, kept many at a time in `.ppf` packs. Each has a name, one of 15 kinds of pixels, and its smaller levels. The ending `1tx` is only the name Game Extractor gives to single textures.

## How to recognise it

In a pack each texture starts with ` XT1` (a space first), which is `1TX ` backwards. The length follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Psychonauts Studio](https://github.com/RayCarrot/PsychonautsStudio) | opens the packs and saves the textures as PNG; also those of the PlayStation 2 |
| [Psychonauts Explorer](https://github.com/bgbennyboy/Psychonauts-Explorer) | shows the textures and saves them as DDS |
| [noclip.website](https://github.com/magcius/noclip.website) | shows the game's places in a browser and reads the textures for it |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows four of the kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [noclip.website, `ppf.ts`](https://github.com/magcius/noclip.website/blob/6825ebad9f1b44fa4f404f15cc15307269b1c863/src/psychonauts/ppf.ts): the pack, the header, all kinds and the levels
- [Game Extractor, `Viewer_PPF_PPAK_1TX_XT1.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PPF_PPAK_1TX_XT1.java): the same header
- [Psychonauts Explorer, `PsychoImageDumper.pas`](https://github.com/bgbennyboy/Psychonauts-Explorer/blob/2cbd7ab91d4d291281c10dd3ff6f147efc0d591e/PsychoImageDumper.pas): how it turns the kinds into DDS
- [Psychonauts Studio, `TextureHelpers.cs`](https://github.com/RayCarrot/PsychonautsStudio/blob/d063a0f98e21da7d166bca9725aee20bb86eab25/src/Helpers/TextureHelpers.cs): the pixels of the Windows and the PlayStation 2 versions

## Samples

None recorded yet.

## Original software

- [Psychonauts, demo](https://archive.org/details/Psychonauts1.02), Windows, 2005
- [Psychonauts](https://archive.org/details/Psychonauts__Europe), Europe, image of the DVD
- [Psychonauts 1.04](https://archive.org/details/psychonauts-linux-gog-phoenix-games-lab), Linux
- [Psychonauts, unfinished version](https://archive.org/details/PsychonautsDec172004prototype), 17 December 2004
- [Psychonauts](https://store.steampowered.com/app/3830), on sale

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT blocks

## Technical specification

Numbers have the low byte first. After ` XT1` and a length of 4 bytes, the texture itself:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | not known |
| 12 | 4 | not 0 if there is a name |
| 16 | 4 | not 0 if the texture is an animation |
| 20 | 20 | not known |
| 40 | 2 | only with a name: its length, with a zero at the end counted |
| 42 | | the name |

Then for an animation 28 bytes, the first 4 of them the number of frames. Then for all:

| Size | Meaning |
|---|---|
| 4 | not known |
| 4 | kind of pixels |
| 4 | 0 picture, 1 cube, 2 volume, 3 depth |
| 4 | flags |
| 4 | width |
| 4 | height |
| 4 | number of levels; 0 = all, down to the last where neither side is 0 |
| 16 | not known |
| | the levels, the largest first |

| Kind | Pixels |
|---|---|
| 0 | 32 bits with opacity |
| 1 | 32 bits without opacity |
| 2 | 16 bits, 4 for each channel |
| 3 | 16 bits, 5 for each colour and 1 for the opacity |
| 4 | 16 bits, 5 for each colour |
| 5 | 16 bits, 5-6-5 |
| 6 | 8 bits, opacity only |
| 7, 8 | 8 bits, grey |
| 9, 10, 11 | DXT1, DXT3, DXT5 |
| 12, 13 | two channels, 8 or 16 bits each |
| 14 | 8 bits with a palette |

## Open questions and notes

- The readers don't agree on the order of the bytes in kind 0. noclip.website has blue, green, red, opacity. Game Extractor has opacity, blue, green, red. Psychonauts Studio treats them as red, green, blue, opacity.
- noclip.website's list of kinds names 8 "AL8" and asks why it is there twice. Psychonauts Explorer guesses that 6 and 14 are DXT5.
- noclip.website names a kind for each number, but its size function has none for 8.

## Sources

- Date, maker: [Wikipedia: Psychonauts](https://en.wikipedia.org/wiki/Psychonauts)
- [noclip.website, `ppf.ts`](https://github.com/magcius/noclip.website/blob/6825ebad9f1b44fa4f404f15cc15307269b1c863/src/psychonauts/ppf.ts)
- [Game Extractor, `Viewer_PPF_PPAK_1TX_XT1.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PPF_PPAK_1TX_XT1.java)
- [Psychonauts Explorer, `PsychoImageDumper.pas`](https://github.com/bgbennyboy/Psychonauts-Explorer/blob/2cbd7ab91d4d291281c10dd3ff6f147efc0d591e/PsychoImageDumper.pas)
- [Psychonauts Studio, `TextureHelpers.cs`](https://github.com/RayCarrot/PsychonautsStudio/blob/d063a0f98e21da7d166bca9725aee20bb86eab25/src/Helpers/TextureHelpers.cs)
