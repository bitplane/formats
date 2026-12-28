---
id: dr-brain-pgf
name: "The Time Warp of Dr. Brain PGF pictures"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["pgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Sierra On-Line"]
first_released: "<=1996"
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

# The Time Warp of Dr. Brain PGF pictures

Archives of the game The Time Warp of Dr. Brain with pictures of 8 bits per pixel and sounds.

## How to recognise it

There is no signature. A picture is exactly 4 bytes longer than its width × height.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the pictures in grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PGF_PGFTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PGF_PGFTEX.java) and [`Plugin_PGF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PGF.java)

## Samples

None recorded yet.

## Original software

- [The Time Warp of Dr. Brain](https://archive.org/details/the-time-warp-of-dr-brain) (CD, 1996)
- [Revision 1](https://archive.org/details/the-time-warp-of-dr.-brain-rev-1-pc-and-mac.-7z) (CD for Windows and Mac, 1997)
- [Mac version](https://archive.org/details/the-time-warp-of-dr-brain_mac)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Archive.** 5 unknown bytes, then 16 for each file: an unknown number, the place, an unknown number and the length, 4 bytes each. One entry has the place 2. It stands for the list itself, and its length is where the list ends.

**Picture:** the width and the height, 2 bytes each, then one byte for each pixel. The reader has no palette.

## Open questions and notes

- Some entries are packed, it seems. Remarks in the reader try to explain them, but it can't open them.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Time_Warp_of_Dr._Brain>
- [`Viewer_PGF_PGFTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PGF_PGFTEX.java)
- [`Plugin_PGF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PGF.java)
- Maker: <https://en.wikipedia.org/wiki/The_Time_Warp_of_Dr._Brain>
