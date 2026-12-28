---
id: god-of-war-ascension-tx
name: "God of War: Ascension TX texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["tx"]
mime_types: []
platforms: ["PlayStation 3"]
developers: ["Santa Monica Studio"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# God of War: Ascension TX texture

Textures of the PlayStation 3 game God of War: Ascension, kept in its `.wad` archives. The header repeats the name of the file, and what follows has the same layout as a DDS header.

## How to recognise it

The first 56 bytes hold the name of the texture, the same as the name of the file without `.TX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_WAD_22_TX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_22_TX.java): the header and the kinds of pixels

## Samples

None recorded yet.

## Original software

- [God of War: Ascension](https://archive.org/details/god-of-war-ascension-iso-parts), PlayStation 3, 2013, American disc BCUS98232
- [God of War: Ascension](https://archive.org/details/god-of-war-ascension-rpcs3), PlayStation 3, the files for the emulator RPCS3

Neither was opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the header with the same order of values

## Technical specification

Numbers are read with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 56 | name |
| 56 | 36 | not known |
| 92 | 4 | height |
| 96 | 4 | width |
| 164 | 4 | `DXT1`, `DXT3` or `DXT5`, or no letters |
| 168 | 4 | bits per pixel |
| 172 | 16 | masks for red, green, blue and opacity, 4 bytes each |
| 208 | | pixels |

These are the places the values have in a [DDS](../d/directdraw-surface.md) file that starts at offset 80. That is our comparison; the reader's source doesn't say it.

Without letters at 164 the masks tell the kind: 32 bits, 16 bits as 1-5-5-5, 4-4-4-4 or 5-6-5, grey with opacity, or 8 bits. The stored picture can be smaller than the size in the header. The reader then halves the width and the height until the picture fits.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: [the game at archive.org](https://archive.org/details/god-of-war-ascension-iso-parts)
- Date: no source
- [Game Extractor, `Viewer_WAD_22_TX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_22_TX.java)
