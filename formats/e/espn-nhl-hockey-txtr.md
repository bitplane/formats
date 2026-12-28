---
id: espn-nhl-hockey-txtr
name: "ESPN NHL Hockey texture"
also_known_as: ["TXTR"]
kinds: ["raster", "texture"]
extensions: ["iff", "dat"]
mime_types: []
platforms: ["PlayStation 2", "Xbox"]
developers: ["Kush Games"]
first_released: "<=2003"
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

# ESPN NHL Hockey texture

8-bit textures inside the `.iff` files of the game ESPN NHL Hockey. A file is a chain of blocks, and each block with the name `TXTR` holds one texture.

## How to recognise it

The file is a chain of blocks with a name of 4 letters and a length. This isn't the [the IFF of the Amiga](../i/ilbm.md): the lengths have the low byte first, and 16 has to be added to them.

## Versions and variants

- `TXTR`: a block in an `.iff` file, with its size in the header.
- `.dat`: plain pictures of 128 × 128 pixels. The `.iff` file of the same name has the list of them and starts with `DIRh`.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures of both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_DAT_DAT_IFF_TXTR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_DAT_IFF_TXTR.java): the blocks and the texture
- [Game Extractor, `Plugin_DAT_96.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_96.java): the list for the `.dat` files
- [Game Extractor, `Viewer_DAT_96_DATTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_96_DATTEX.java): their pictures

## Samples

None recorded yet.

## Original software

- [ESPN NHL Hockey](https://archive.org/details/espn-nhl-hockey-.-xbox) (Xbox)
- [Copy for reviewers](https://archive.org/details/ESPNNHLHockeyAug212003prototype) (PlayStation 2, August 2003)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. All places are counted from the start of the block.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TXTR` |
| 4 | 4 | length of the block, less 16 |
| 8 | 40 | among them the length and the name again |
| 48 | | description, ended by a zero and filled up to a multiple of 4 |
| | | not known; zeroes, then 12 bytes that aren't |
| | 2 | width |
| | 2 | height |
| | | not known; among them the places of up to 7 levels |
| 272 | | pixels, one byte each, top row first |

The palette is in the last 1,024 bytes of the block: 256 colours of red, green, blue and opacity. It is in the order that the PlayStation 2 uses: in each group of 32 colours, colours 8 to 15 and 16 to 23 have changed places. The opacity goes to 128; the reader doubles it.

**Pictures in a `.dat` file.** The `.iff` file starts with `DIRh` and has the same name again at offset 28. At 48 is a description, ended by a zero and filled up to a multiple of 4. Then come 8 bytes for each entry: the place in the `.dat` file and the length. A picture has 25,600 bytes. First come 1,024 bytes of palette, ordered as above and with the same opacity, then 128 × 128 pixels, one byte each. What the 8,192 bytes after them hold isn't known.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/ESPN_NHL_Hockey>
- [Game Extractor, `Plugin_DAT_96.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_96.java)
- [Game Extractor, `Viewer_DAT_96_DATTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_96_DATTEX.java)
- [Game Extractor, `Viewer_DAT_DAT_IFF_TXTR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_DAT_IFF_TXTR.java)
