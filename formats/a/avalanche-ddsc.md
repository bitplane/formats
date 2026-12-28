---
id: avalanche-ddsc
name: "Avalanche DDSC texture"
also_known_as: ["AVTX", "Just Cause 3 texture"]
kinds: ["texture"]
extensions: ["ddsc", "hmddsc", "atx1", "atx2", "atx3"]
mime_types: []
platforms: ["Windows"]
developers: ["Avalanche Studios"]
first_released: "<=2015"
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

# Avalanche DDSC texture

Textures of games by Avalanche Studios, such as Just Cause 3 and theHunter: Call of the Wild. The larger sizes of a texture can be in other files with the same name, so that the game loads them only when it needs them.

## How to recognise it

The file starts with `AVTX`. Files with the high byte first start with `XTVA`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.arc` archives and shows the textures of theHunter: Call of the Wild and Second Extinction |
| [Gibbed's Just Cause 3 tools](https://github.com/tim42/gibbed-justcause3-tools-fork) | change the textures of Just Cause 3 to DDS files and back |
| [DECA](https://github.com/kk49/deca) | shows and changes the textures of several games by Avalanche |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ARC_10_DDSC_AVTX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_10_DDSC_AVTX.java) and [`Plugin_ARC_10`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ARC_10.java)
- Gibbed's Just Cause 3 tools: [`TextureFile.cs`](https://github.com/tim42/gibbed-justcause3-tools-fork/blob/0c0f63c720478de64a5f4171913d5da2af7b62fd/Gibbed.JustCause3.FileFormats/TextureFile.cs)
- DECA: [`ff_avtx.py`](https://github.com/kk49/deca/blob/a5b171c0866d46204d3ea9e1135f1532b4f01895/python/deca/deca/ff_avtx.py)

## Samples

None recorded yet.

## Original software

- [Just Cause 3 at Steam](https://store.steampowered.com/app/225540/Just_Cause_3/), for Windows, for sale
- [theHunter: Call of the Wild at Steam](https://store.steampowered.com/app/518790/), for Windows, for sale

None of them was opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the same kinds of pixels, with the same numbers in its newer header

## Technical specification

Numbers have the low byte first. The header has 128 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `AVTX` |
| 4 | 2 | 1, the version |
| 6 | 1 | not known |
| 7 | 1 | number of dimensions, 2 for a flat picture |
| 8 | 4 | kind of pixels |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 2 | depth |
| 18 | 2 | flags: 1 larger sizes are in other files, 8 not known, 64 cube |
| 20 | 1 | number of sizes |
| 21 | 1 | number of sizes in this file |
| 22 | 10 | not known |
| 32 | 96 | eight parts of 12 bytes |

**Part:** place (4), length (4), two unknown bytes, another unknown byte, and a byte that is 1 if the part is in another file.

**Pixels:** the kinds are the numbers of Direct3D 10 and later (`DXGI_FORMAT`):

| Kind | Pixels |
|---|---|
| 61 | one channel, 8 bits |
| 71 | BC1 (DXT1) |
| 74 | BC2 (DXT3) |
| 77 | BC3 (DXT5) |
| 80 | BC4 |
| 83 | BC5 |
| 87 | blue, green, red, opacity |
| 98 | BC7 |

DECA knows more of these numbers. The sizes in the main file go from large to small. In a cube, the six sides of one size come together, not as in a DDS file.

The files with the larger sizes have the ending `.hmddsc` in Just Cause 3, and `.atx1`, `.atx2` and so on in later games. They have no header. DECA reads their sizes from small to large, and the first file follows on from the main one.

## Open questions and notes

- DECA treats the eight parts as a length of the header, a length of the pixels and unknown bytes. Gibbed's tools use all eight.
- Game Extractor has a remark that the kinds 71 and 83 aren't clear. The numbers of Direct3D explain them.

## Sources

- Date: <https://en.wikipedia.org/wiki/Just_Cause_3>
- [`Viewer_ARC_10_DDSC_AVTX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_10_DDSC_AVTX.java)
- [`Plugin_ARC_10`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ARC_10.java)
- [`TextureFile.cs`](https://github.com/tim42/gibbed-justcause3-tools-fork/blob/0c0f63c720478de64a5f4171913d5da2af7b62fd/Gibbed.JustCause3.FileFormats/TextureFile.cs)
- [`ff_avtx.py`](https://github.com/kk49/deca/blob/a5b171c0866d46204d3ea9e1135f1532b4f01895/python/deca/deca/ff_avtx.py)
