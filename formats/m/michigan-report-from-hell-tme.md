---
id: michigan-report-from-hell-tme
name: "Michigan: Report from Hell TME textures"
also_known_as: ["GMDF"]
kinds: ["texture"]
extensions: ["tme", "gmd", "gmf"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Grasshopper Manufacture"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# Michigan: Report from Hell TME textures

Textures inside the 3D models of the PlayStation 2 game Michigan: Report from Hell. A model file has a block at its end with all its pictures. They have 16 or 256 colours.

## How to recognise it

The model file starts with `GMDF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the model files and shows the textures; it gives them the ending `.tme` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_GMD_GMDF_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GMD_GMDF_TEX.java) and [`Plugin_GMD_GMDF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GMD_GMDF.java)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the title and the numbers of the discs; it has only the [cover](https://archive.org/details/sles-53073-spain-covers_JPG), the [manual](https://archive.org/details/sles-53073-spain-manual_JPG) and the [label of the Japanese disc](https://archive.org/details/michigan-disc), and films of the game.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first, unless said otherwise.

**Model file:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GMDF` |
| 4 | 4 | 8 |
| 8 | 12 | not known |
| 20 | 4 | place of the corner points |
| 24 | 4 | place of a block that isn't known, or 0 |
| 28 | 4 | place of the block with the pictures |
| 32 | 32 | 0 |
| 64 | 4 each | places of the parts of the model, ended by 0 |

**Block with the pictures.** The number 16, two places that aren't known, the number of pictures, and then the place of each. These places are counted from the start of the block.

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 16 for 4 bits per pixel, else 8 bits |
| 1 | 63 | not known |
| 64 | 4 | width |
| 68 | 4 | height |
| 72 | 40 | not known |
| 112 | | the pixels |
| | 96 | not known; much like the fields from 16 to 112, for the palette |
| | 64 or 1,024 | the palette: 16 or 256 colours of red, green, blue, opacity |

In pixels of 4 bits the low half of a byte is the left one. Full opacity is 128. The palette with 256 colours has the order that the PlayStation 2 uses: in each group of 32 colours, 8 to 15 and 16 to 23 have changed places.

## Open questions and notes

- The reader also takes 4 bits when width × height is more than the length of the picture.
- This rests on one reader.

## Sources

- Maker: [Wikipedia: Michigan: Report from Hell](https://en.wikipedia.org/wiki/Michigan:_Report_from_Hell)
- Date: <https://en.wikipedia.org/wiki/Michigan:_Report_from_Hell>
- [`Viewer_GMD_GMDF_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GMD_GMDF_TEX.java)
- [`Plugin_GMD_GMDF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GMD_GMDF.java)
