---
id: nhl-faceoff-textures
name: "NHL FaceOff textures"
also_known_as: ["TEX PSX", "SolWorks Tex", "TEXPSX"]
kinds: ["texture"]
extensions: ["dat", "tex", "tif"]
mime_types: []
platforms: ["PlayStation", "PlayStation 2"]
developers: ["Killer Game", "SolWorks"]
first_released: "<=1998"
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

# NHL FaceOff textures

Collections of textures in the ice hockey games NHL FaceOff 99 and NHL FaceOff 2001. There are three layouts. Two of them name themselves at the start of each picture and have a palette.

## How to recognise it

The files start with `TEX PSX ` or with `SolWorks Tex`. The third layout has no signature. Its length is a whole number of times 8,192.

## Versions and variants

| Start | Pixels | Games that the reader names |
|---|---|---|
| `TEX PSX ` | palette of 16-bit colours | NHL FaceOff 99 and 2001, 007: Tomorrow Never Dies |
| `SolWorks Tex` | palette of 32-bit colours | NHL FaceOff 2001 |
| none | 16-bit colours, all 64 × 64 | NHL FaceOff 99 |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_TEXPSX_TEXPSX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_TEXPSX_TEXPSX.java) and [`Viewer_TEX_SOLWORKSTEX_TIF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_SOLWORKSTEX_TIF.java) and [`Viewer_DAT_101_DATTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_101_DATTEX.java) and [`Plugin_DAT_TEXPSX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_TEXPSX.java) and [`Plugin_TEX_SOLWORKSTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_SOLWORKSTEX.java) and [`Plugin_DAT_101`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_101.java)

## Samples

None recorded yet.

## Original software

- [NHL FaceOff 99, demo](https://archive.org/details/psx_nhlfce99d), PlayStation, 1998
- [NHL FaceOff 99](https://archive.org/details/psx_nhlfce99), PlayStation, 1998
- [NHL FaceOff 2001, demo](https://archive.org/details/psx_nhlfc2k1d), PlayStation
- [NHL FaceOff 2001](https://archive.org/details/psx_nhlfc2k1), PlayStation, 2000
- [NHL FaceOff 2001, build of 13 July 2000](https://archive.org/details/NHLFaceOff2001Jul132000prototype), from before the release

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first. In the two layouts with a palette a pixel is one byte.

**`TEX PSX `.** Each picture is filled up with zeroes so that the next one starts at a multiple of 6,144 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `TEX PSX ` |
| 8 | 12 | not known; the first two numbers are 1 |
| 20 | 4 | place of the palette: 0 here, 1 after the pixels |
| 24 | 512 | palette of 256 colours, only if the number before is 0 |
| | 16 | name, filled up with zeroes |
| | 4, 4 | width and height |
| | 8 | 0 and 64 |
| | | the pixels |
| | 512 | palette, only if the number at 20 is 1 |

A colour has 2 bytes: red in bits 0 to 4, green in 5 to 9, blue in 10 to 14. The reader ignores the highest bit.

**`SolWorks Tex`.** An entry can hold several pictures. The next entry starts after the last pixels or at the next multiple of 1,024. An entry can also start with `CAT` instead.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `SolWorks Tex` |
| 12 | 8 | not known |
| 20 | 4 | number of pictures |
| 24 | 4 | place of the list: 32, 40 or 1,064 |
| 28 | 4 | not known |
| 32 | 4 | number of colours; not there if the list is at 32, which means 256 |
| 36 | 4 | 40; not there if the list is at 32 |
| 40 | 1,024 | palette for all pictures, only if the list is at 1,064 |

The list has 56 bytes for each picture: the name (32 bytes), the width, the height, 2, 0, the place of the palette and the place of the pixels. Places are counted from the start of the entry. If there is a palette for all, the place of the palette doesn't count. A colour has 4 bytes: red, green, blue, opacity.

**Without a header.** Pictures of 64 × 64 pixels follow each other, 8,192 bytes each. A pixel has 2 bytes with the colours as in `TEX PSX `.

## Open questions and notes

- This rests on one reader.

## Sources

- Maker of FaceOff 99: [Wikipedia: NHL FaceOff 99](https://en.wikipedia.org/wiki/NHL_FaceOff_99)
- Maker of FaceOff 2001: [Wikipedia: NHL FaceOff 2001](https://en.wikipedia.org/wiki/NHL_FaceOff_2001)
- Date: <https://en.wikipedia.org/wiki/NHL_FaceOff_99>
- [`Viewer_DAT_TEXPSX_TEXPSX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_TEXPSX_TEXPSX.java)
- [`Viewer_TEX_SOLWORKSTEX_TIF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_SOLWORKSTEX_TIF.java)
- [`Viewer_DAT_101_DATTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_101_DATTEX.java)
- [`Plugin_DAT_TEXPSX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_TEXPSX.java)
- [`Plugin_TEX_SOLWORKSTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_SOLWORKSTEX.java)
- [`Plugin_DAT_101`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_101.java)
