---
id: theme-hospital-animation
name: "Theme Hospital animation"
also_known_as: []
kinds: ["animation"]
extensions: ["dat", "tab"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Bullfrog Productions"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Theme Hospital animation

The moving figures and machines of Theme Hospital. A frame is put together from many small sprites, and parts such as heads and clothes are in layers that the game switches on and off. The data is split into six files that lead from one to the next.

## How to recognise it

There is no signature. The files belong together by their place in the game.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [AnimView, part of CorsixTH](https://github.com/CorsixTH/CorsixTH) (Windows) | shows and exports the animations |
| [CorsixTH](https://github.com/CorsixTH/CorsixTH) | a new engine for the game |
| [THViewer](https://github.com/alexandergitter/THViewer) (Java) | an older viewer for the game's files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Theme Hospital format specification](https://github.com/CorsixTH/theme-hospital-spec/blob/35176b3ac8c51e886f1c5167c82fafa23c6d42f7/format-specification.md)
- CorsixTH, [`th_gfx.cpp`](https://github.com/CorsixTH/CorsixTH/blob/00795b7a4b0448e1b906479fc1615869ae1890f8/CorsixTH/Src/th_gfx.cpp)
- THViewer, [`FramesReader.java`](https://github.com/alexandergitter/THViewer/blob/2116ef8c9bc7a531a8e1043fce60372a4e318db4/src/main/java/thv/th/reader/FramesReader.java) and [`SpriteElementReader.java`](https://github.com/alexandergitter/THViewer/blob/2116ef8c9bc7a531a8e1043fce60372a4e318db4/src/main/java/thv/th/reader/SpriteElementReader.java)

## Samples

None recorded yet.

## Original software

- [Theme Hospital, demo](https://archive.org/details/theme-hospital-demo-1996): for DOS, program of February 1996. Its list shows data files, but none of the six by name
- [Theme Hospital](https://archive.org/details/Theme_Hospital_CD-ROM_Classics_Europe): the full game, European disc image

None of them was opened for this page.

## Related formats

- [Bullfrog sprites (.dat and .tab)](../b/bullfrog-tab-sprites.md): the sprites that the frames are made of, with their packing

## Technical specification

Numbers have the low byte first.

1. **Start file**, 8 bytes for each animation: number of its first frame (4), number of a related animation or 0 (4)
2. **Frame file**, 10 bytes for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | where its list begins in the list file, counted in numbers of 2 bytes |
| 0x04 | 1 | width |
| 0x05 | 1 | height |
| 0x06 | 1 | number of a sound, or 0 |
| 0x07 | 1 | flags: 1 marks the first frame |
| 0x08 | 2 | number of the next frame. The last one leads back to the first |

3. **List file**: numbers of elements, 2 bytes each. 0xFFFF ends a list. The elements are drawn in this order
4. **Element file**, 6 bytes for each element:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | place of the sprite's entry in the table file, in bytes |
| 0x02 | 1 | x |
| 0x03 | 1 | y |
| 0x04 | 1 | upper 4 bits: layer, 0 to 12. Lower 4 bits: 1 turns the sprite upside down, 2 swaps left and right, 4 and 8 draw it with an alpha of 50% and 75% |
| 0x05 | 1 | choice in this layer |

5. the table and the pixels of the sprites, see the page above

An element is always drawn if its choice is 0. If not, it is drawn only when the game has picked this choice for the layer.

## Open questions and notes

- THViewer agrees on the frames, lists and elements.
- The document says that elements with the choice 1 are always drawn too. CorsixTH does this only for 0.

## Sources

- Date: <https://en.wikipedia.org/wiki/Theme_Hospital>
- [Theme Hospital format specification](https://github.com/CorsixTH/theme-hospital-spec/blob/35176b3ac8c51e886f1c5167c82fafa23c6d42f7/format-specification.md)
- [`th_gfx.cpp`](https://github.com/CorsixTH/CorsixTH/blob/00795b7a4b0448e1b906479fc1615869ae1890f8/CorsixTH/Src/th_gfx.cpp)
- [`FramesReader.java`](https://github.com/alexandergitter/THViewer/blob/2116ef8c9bc7a531a8e1043fce60372a4e318db4/src/main/java/thv/th/reader/FramesReader.java)
- [`SpriteElementReader.java`](https://github.com/alexandergitter/THViewer/blob/2116ef8c9bc7a531a8e1043fce60372a4e318db4/src/main/java/thv/th/reader/SpriteElementReader.java)
- Date and maker: <https://en.wikipedia.org/wiki/Theme_Hospital>
