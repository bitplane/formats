---
id: split-second-textures
name: "Split/Second textures"
also_known_as: ["TEXS", "SXET", "streamtex"]
kinds: ["texture"]
extensions: ["textures", "texs", "streamtex"]
mime_types: []
platforms: ["Windows"]
developers: ["Black Rock Studio"]
first_released: "<=2010"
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

# Split/Second textures

Many [DDS](../d/directdraw-surface.md) files in one file, with a list and names, from the racing game Split/Second. Large textures can be in a second file with the ending `.streamtex`.

## How to recognise it

The file starts with `SXET`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.ark` archives and shows the textures |
| [TEXembed](https://github.com/theUssa1n/TEXembed) | shows, takes out and replaces textures; one of its 45 commits is marked as made with an AI tool |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ARK_4_TEXS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARK_4_TEXS.java) and [`Plugin_TEXS_SXET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEXS_SXET.java)
- TEXembed: [`textures.rs`](https://github.com/theUssa1n/TEXembed/blob/d99e4762e58d7a434677d95c611000e36969cbd4/src/formats/textures.rs)
- TEXembed: [`streamtex.rs`](https://github.com/theUssa1n/TEXembed/blob/d99e4762e58d7a434677d95c611000e36969cbd4/src/formats/streamtex.rs), the second file

## Samples

None recorded yet.

## Original software

- [Split/Second](https://archive.org/details/splitsecond-pc-redump), Windows, 2010, disc image

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first. All places in the header are counted from offset 16.

| Offset | Meaning |
|---|---|
| 0 | `SXET` |
| 4 | 12 |
| 8 | 0 |
| 12 | length of the header after offset 16; the DDS files start there |
| 16 | number of textures |
| 20 | place of the list of textures |
| 24, 28 | number and place of another list |
| 32 | number of groups |
| 36 | place of the list of groups |

**Texture in the list**, 64 bytes: the number of its name at 4, the kind of pixels at 12, the number of sides at 16, the number of sizes at 20, the width at 24 and the height at 28.

**Group**, 16 bytes: the length of its DDS files, an unknown number, the number of its entries and the place of its entries.

**Entry of a group**, 12 bytes: the place of the texture in the list, an unknown number, and the place of the DDS file, counted from the start of the group. The groups follow each other after the header.

Each DDS file has its length in front (4 bytes). After the last one come the letters `MN2C` and the names: number, length and text for each.

If the length of a group is 0, its DDS files are in the `.streamtex` file with the same name, and the places count from the start of that file.

| Kind (hexadecimal) | Pixels |
|---|---|
| 2 | blue, green, red, opacity |
| 21 | DXT1 |
| 22, 23 | DXT2, DXT3 |
| 24 | DXT4 or DXT5 |

## Open questions and notes

- In a few files of the game the length in front of a DDS file in the `.streamtex` is wrong by some bytes. TEXembed works it out from the DDS header instead.

## Sources

- Date: <https://en.wikipedia.org/wiki/Split/Second>
- [`Viewer_ARK_4_TEXS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARK_4_TEXS.java)
- [`Plugin_TEXS_SXET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEXS_SXET.java)
- [`textures.rs`](https://github.com/theUssa1n/TEXembed/blob/d99e4762e58d7a434677d95c611000e36969cbd4/src/formats/textures.rs)
- [`streamtex.rs`](https://github.com/theUssa1n/TEXembed/blob/d99e4762e58d7a434677d95c611000e36969cbd4/src/formats/streamtex.rs)
