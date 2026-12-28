---
id: angel-studios-tex
name: "Angel Studios TEX texture"
also_known_as: ["Midtown Madness TEX", "Midnight Club TEX", "Red Dead Revolver TEX"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows", "Xbox", "PlayStation 2"]
developers: ["Angel Studios"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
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

# Angel Studios TEX texture

Textures in the games of Angel Studios, among them Midtown Madness 2, Midnight Club and Red Dead Revolver. A short header is followed by the pixels, with or without a palette, and by smaller sizes of the same picture.

## How to recognise it

There is no signature. The number at offset 4 is one of the kinds below. Often the length of the file agrees with the width, height, kind and number of sizes.

## Versions and variants

The kinds with DXT blocks and the grey kinds 8, 9 and 10 came with Midnight Club 2. Midtown Madness 2 and the first Midnight Club don't know them.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.dat` archives and shows the textures of Red Dead Revolver |
| [AngelStudiosBlenderAddon](https://github.com/Dummiesman/AngelStudiosBlenderAddon) | an add-on for the 3D program Blender; reads and writes the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_DAVE_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_DAVE_TEX.java) and [`Plugin_DAT_DAVE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_DAVE.java)
- AngelStudiosBlenderAddon: [`tex_file.py`](https://github.com/Dummiesman/AngelStudiosBlenderAddon/blob/e67aec0101bcd4d67853dd02f5638760d8ac52ae/io_scene_angelstudios/tex_file.py)
- angel-file-formats: [`TEX.md`](https://github.com/Dummiesman/angel-file-formats/blob/29645c4de60ab37e2373f20382febbcf83a1b7bf/General/TEX.md), a description by the author of the add-on

## Samples

None recorded yet.

## Original software

- [Midtown Madness 2, trial version](https://archive.org/details/mm2trial_111), November 2000, published by Microsoft, for Windows
- [Midnight Club: Street Racing](https://archive.org/details/midnight-club-street-racing-ps2-classics-slus-20063), 2000, for the PlayStation 2
- [Red Dead Revolver](https://archive.org/details/REDDEADREVOLVER), for the PlayStation 2
- [Red Dead Revolver, prototype of 15 January 2002](https://archive.org/details/red-dead-revolver-jan-15-2002-prototype.-7z), an unfinished version

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | kind of pixels |
| 6 | 2 | number of sizes |
| 8 | 2 | not known; the add-on writes 1 |
| 10 | 4 | flags |
| 14 | | palette, if there is one, then the pixels |

| Kind | Pixels |
|---|---|
| 1 | 8 bits, palette of 256 colours; the opacity in the palette doesn't count |
| 2 | palette of 256 colours; 2 bytes for each pixel, the number of the colour and the opacity |
| 6 | 16 bits: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14, opacity in 15 |
| 8 | 8 bits, grey |
| 9 | 8 bits: grey in the low half, opacity in the high half |
| 10 | 2 bytes: opacity, then grey |
| 11 | 8 bits, only opacity |
| 14 | as kind 1, but the opacity in the palette counts |
| 15 | 4 bits, palette of 16 colours, without opacity |
| 16 | as 15, with opacity |
| 17 | 3 bytes: red, green, blue |
| 18 | 4 bytes: red, green, blue, opacity |
| 22, 24, 26 | DXT1, DXT3, DXT5 |

The colours of a palette have 4 bytes: blue, green, red, opacity. The smaller sizes follow the first one without gaps, each half as wide and half as high.

| Flag | Meaning |
|---|---|
| 1 | don't repeat the texture sideways |
| 2, 4 | shadows of clouds, in Midtown Madness 2 |
| 20 (hexadecimal) | seen from both sides, in Midnight Club 2 |
| 10000 | don't repeat the texture up and down |
| 40000, 80000 | smoothing, and smoothing between the sizes; from Midnight Club 2 on |

## Open questions and notes

- The description says that the top row comes first, and the add-on reads it so. Game Extractor turns the pictures of kinds 17, 22, 24 and 26 upside down, but not those with a palette.
- In 4-bit pictures Game Extractor takes the low half of a byte as the left pixel. The formula in the add-on for choosing the half looks like a mistake, so it doesn't help here.
- The description and the add-on have the same author.

## Sources

- Date: <https://en.wikipedia.org/wiki/Midtown_Madness_2>
- [`Viewer_DAT_DAVE_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_DAVE_TEX.java)
- [`Plugin_DAT_DAVE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_DAVE.java)
- [`tex_file.py`](https://github.com/Dummiesman/AngelStudiosBlenderAddon/blob/e67aec0101bcd4d67853dd02f5638760d8ac52ae/io_scene_angelstudios/tex_file.py)
- [`TEX.md`](https://github.com/Dummiesman/angel-file-formats/blob/29645c4de60ab37e2373f20382febbcf83a1b7bf/General/TEX.md)
