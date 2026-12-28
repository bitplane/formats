---
id: syphon-filter-bin
name: "Syphon Filter BIN textures"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["bin"]
mime_types: []
platforms: ["PlayStation"]
developers: ["Eidetic"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Syphon Filter BIN textures

Textures of the PlayStation game Syphon Filter. The files hold only pixels; the palettes of all of them are in one file called `ZCLUT.BIN` in the same archive.

## How to recognise it

There is no signature. The files are 32,768 bytes long and have a file `ZCLUT.BIN` beside them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures with the palette that has the same number as the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_HOG_BIN.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HOG_BIN.java): the pixels and the palettes

## Samples

None recorded yet.

## Original software

- [Syphon Filter, USA, 1.0](https://archive.org/details/psx_syphonfa): 1999, disc image
- [Syphon Filter 2, disc for the press](https://archive.org/details/SyphonFilter2PressDisc20000113): 13 January 2000. That the second game uses the same files is not proven

None of them was opened for this page.

## Related formats

None known.

## Technical specification

**Texture:** 128 × 256 pixels, one byte for each, top row first, not packed. This is the size of a page in the PlayStation's picture memory when a pixel has 8 bits.

**`ZCLUT.BIN`:** palettes of 512 bytes, one after another. Each has 256 colours of 2 bytes, low byte first: red in bits 0–4, green in bits 5–9, blue in bits 10–14 and one more bit, 15.

The reader gives the first file of the archive the first palette, the second file the second one, and so on.

## Open questions and notes

- A search of public code found no other reader.
- That the number of the file is the number of its palette is what the reader does; it falls back on the first palette if there are too few.
- Files with another length aren't understood by the reader.

## Sources

- [Game Extractor, `Viewer_HOG_BIN.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HOG_BIN.java)
- Date and maker: <https://en.wikipedia.org/wiki/Syphon_Filter_(video_game)>
