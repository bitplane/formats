---
id: snowblind-tex
name: "Snowblind TEX texture"
also_known_as: ["Baldur's Gate: Dark Alliance TEX", "The Bard's Tale TEX"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["PlayStation 2", "Xbox", "Windows"]
developers: ["Snowblind Studios"]
first_released: "<=2001"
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

# Snowblind TEX texture

Textures of Baldur's Gate: Dark Alliance and other games with the same engine, such as The Bard's Tale. The PlayStation 2 files hold the very commands that send the picture to the graphics chip. The Xbox and Windows files have a plain header.

## How to recognise it

There is no signature. The number at 8 is 56 in Xbox and Windows files. The number at 16 is 128 in PlayStation 2 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.lmp` archives of The Bard's Tale for Windows and shows the textures |
| [bgda-explorer](https://github.com/bigianb/bgda-explorer) | shows the textures of Baldur's Gate: Dark Alliance and related games for the PlayStation 2 and the Xbox |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_LMP_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_LMP_TEX.java) and [`Plugin_LMP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_LMP.java)
- bgda-explorer: [`TexDecoder.cs`](https://github.com/bigianb/bgda-explorer/blob/abb93ea16e65c712e38a3a2eb330e8a4f235792f/WorldExplorer/JetBlackEngineLib/Data/Textures/TexDecoder.cs)
- bgda-explorer: [`XboxTexDecoder.cs`](https://github.com/bigianb/bgda-explorer/blob/abb93ea16e65c712e38a3a2eb330e8a4f235792f/WorldExplorer/JetBlackEngineLib/Data/Textures/XboxTexDecoder.cs), the Xbox files
- bgda-explorer: [`PalEntry.cs`](https://github.com/bigianb/bgda-explorer/blob/abb93ea16e65c712e38a3a2eb330e8a4f235792f/WorldExplorer/JetBlackEngineLib/Data/Textures/PalEntry.cs), the palettes

## Samples

None recorded yet.

## Original software

- [Baldur's Gate: Dark Alliance](https://archive.org/details/sony_playstation2_b), PlayStation 2, disc images of the versions for the USA, Europe and Japan, in a big collection
- [Baldur's Gate: Dark Alliance, trial build of 7 October 2001](https://archive.org/details/BaldursGateDarkAllianceOct72001prototype), PlayStation 2
- [Baldur's Gate: Dark Alliance, trial build of 22 June 2002](https://archive.org/details/BaldursGateDarkAllianceJun222002prototype), Xbox

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Xbox and Windows:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | not known; the first two bytes differ |
| 8 | 4 | place of the palette, 56 |
| 12 | 44 | 0 |
| 56 | 1,024 | palette of 256 colours: red, green, blue, opacity |
| 1,080 | | the pixels, one byte each, top row first |

**PlayStation 2:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 6 | 2 | length of the commands, in units of 16 bytes |
| 16 | 4 | place of the commands |

The commands are a chain of blocks for the console's graphics chip. Each starts with a tag of 16 bytes that says how much follows. Some set registers: 50 (hexadecimal) says where in the graphics memory the picture goes, 51 the position inside it, 52 the size. Others carry pixels. bgda-explorer doesn't follow every command. It looks at the first tag:

- **Four registers set:** a palette comes first, with 16 or 256 colours, then the picture in one or more parts. With 256 colours, 8 to 15 and 16 to 23 have changed places in each group of 32. Pictures with 8 bits are sent as if they had 32 bits per pixel, so the reader copies the chip's memory to put the pixels in order. Pictures with 4 bits come this way or in plain rows, the low half of a byte first.
- **Three registers set:** no palette. The pixels start at 208 with red, green, blue and opacity.

## Open questions and notes

- bgda-explorer says that an opacity of 128 means "see-through" in the PlayStation 2 files, and 0 to 127 go from invisible to solid. Many other games of this console use 128 for solid.
- It also calls its treatment of palettes with 1,024 colours a "hack".

## Sources

- Date: <https://en.wikipedia.org/wiki/Baldur%27s_Gate:_Dark_Alliance>
- [`Viewer_LMP_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_LMP_TEX.java)
- [`Plugin_LMP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_LMP.java)
- [`TexDecoder.cs`](https://github.com/bigianb/bgda-explorer/blob/abb93ea16e65c712e38a3a2eb330e8a4f235792f/WorldExplorer/JetBlackEngineLib/Data/Textures/TexDecoder.cs)
- [`XboxTexDecoder.cs`](https://github.com/bigianb/bgda-explorer/blob/abb93ea16e65c712e38a3a2eb330e8a4f235792f/WorldExplorer/JetBlackEngineLib/Data/Textures/XboxTexDecoder.cs)
- [`PalEntry.cs`](https://github.com/bigianb/bgda-explorer/blob/abb93ea16e65c712e38a3a2eb330e8a4f235792f/WorldExplorer/JetBlackEngineLib/Data/Textures/PalEntry.cs)
