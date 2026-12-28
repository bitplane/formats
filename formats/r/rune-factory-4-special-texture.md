---
id: rune-factory-4-special-texture
name: "Rune Factory 4 Special texture"
also_known_as: ["RES", "PIXL"]
kinds: ["texture"]
extensions: ["texture"]
mime_types: []
platforms: ["Windows"]
developers: ["Hakama"]
first_released: "<=2021"
date_basis: "sourced limit: the day the Windows version came out, 7 December 2021"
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

# Rune Factory 4 Special texture

Textures of the Windows version of the game Rune Factory 4 Special. The layout is close to Nintendo's texture files for the Switch, with other names for the blocks. A file has one picture or the frames of an animation. The pictures lie on their side.

## How to recognise it

The file starts with `RES` and a zero. The number at 12 is the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the first picture of a file |
| [rf4-modkit](https://github.com/arryndoestech/rf4-modkit) | a kit for changing the game; reads and writes all frames and all kinds of pixels, and explains the format at length |
| [Rune-Factory-4-Special-Texture-Extractor](https://github.com/darkxex/Rune-Factory-4-Special-Texture-Extractor) | writes the frames as DDS files and puts them back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_MBUNDLE_BPLIST00_TEXTURE_RES`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MBUNDLE_BPLIST00_TEXTURE_RES.java)
- rf4-modkit: [`texture.py`](https://github.com/arryndoestech/rf4-modkit/blob/799828a433d0e5be537b977918d5a7c773ad1200/rf4s_modkit/texture.py)
- Rune-Factory-4-Special-Texture-Extractor: [`Program.cs`](https://github.com/darkxex/Rune-Factory-4-Special-Texture-Extractor/blob/b7c0f0944e274a4f6eaf85b8623bbea10ccd11a6/RF4STextureExtractor/Program.cs)

## Samples

None recorded yet.

## Original software

- [Rune Factory 4 Special](https://store.steampowered.com/app/1580240/) (XSEED Games, 2021, Windows), on Steam

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Places have 8 bytes and are counted from the start of the file, unless said otherwise.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `RES` and a zero |
| 12 | 4 | length of the file |
| 16 | 4 | place of the block `_RLT`, the list of places that change when the file is loaded |
| 20 | 4 | place of the texts |
| 24 | 4 | place of the name |
| 28 | 4 | length of the file |
| 36 | 4 | number of frames |
| 40 | 8 | place of the list with the places of the frame blocks |
| 48 | 8 | place of the block `DESC` with the pixels |
| 56 | 8 | place of the list of names, `_DIC` |

What the places left out of these tables hold isn't known or doesn't matter for the picture.

**Frame block.** There is one for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PIXL` |
| 4 | 4 | length of the block |
| 18 | 2 | order of the pixels; the game doesn't look at it |
| 22 | 2 | number of sizes, 1 in all files of the game |
| 28 | 4 | kind of pixels |
| 36 | 4 | width |
| 40 | 4 | height |
| 80 | 4 | length of the pixels |
| 96 | 8 | place of the name |
| 112 | 8 | place of a list; its first entry is the place of the pixels |

**Pixel block.** `DESC`, 0, the length of the block with these 16 bytes (8 bytes), and then the pixels of all frames.

| Kind (hexadecimal) | Pixels |
|---|---|
| 201 | 8 bits, one colour |
| 301 | 16 bits: 4 each for red, green, blue, opacity, from the lowest |
| 501 | 16 bits: red in bits 0 to 4, green in 5 to 9, blue in 10 to 14, opacity in 15 |
| B01, B03 | red, green, blue, opacity, one byte each |
| 1A01, 1B01, 1C01 | BC1, BC2, BC3 |
| 2001 | BC7 |
| 2D01, 3101 | ASTC with blocks of 4 × 4 or 6 × 6 |

In the files of the game there are only 2001 and B01, says rf4-modkit. The pixels are row by row, without the order in blocks that the Switch uses. To see the picture upright, turn it a quarter to the left.

## Open questions and notes

- Game Extractor and the older extractor take all pictures as BC7. The older one takes the length of the first frame block for all of them.
- Game Extractor finds the pixels right behind the header of `DESC`, rf4-modkit through the list in the frame block.
- The comments of rf4-modkit describe what the game's program itself does. They haven't been checked.

## Sources

- Date: <https://en.wikipedia.org/wiki/Rune_Factory_4>
- [`Viewer_MBUNDLE_BPLIST00_TEXTURE_RES`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MBUNDLE_BPLIST00_TEXTURE_RES.java)
- [`texture.py`](https://github.com/arryndoestech/rf4-modkit/blob/799828a433d0e5be537b977918d5a7c773ad1200/rf4s_modkit/texture.py)
- [`Program.cs`](https://github.com/darkxex/Rune-Factory-4-Special-Texture-Extractor/blob/b7c0f0944e274a4f6eaf85b8623bbea10ccd11a6/RF4STextureExtractor/Program.cs)
- [Rune Factory 4 Special on Steam](https://store.steampowered.com/app/1580240/): day of the Windows version
- <https://en.wikipedia.org/wiki/Rune_Factory_4>: maker of the Special version
