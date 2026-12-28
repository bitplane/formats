---
id: espn-national-hockey-night-texture
name: "ESPN National Hockey Night texture"
also_known_as: []
kinds: ["texture"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "original software", "specification"]
---

# ESPN National Hockey Night texture

Plain 16-bit textures in the `.bin` files of the game ESPN National Hockey Night.

## How to recognise it

The file starts with `MWo3`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BIN_MWO3_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_MWO3_BINTEX.java) and [`Plugin_BIN_MWO3`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_MWO3.java)

## Samples

None recorded yet.

## Original software

No copy of the game was found. The items of the Internet Archive were searched by title. It has a [manual](https://archive.org/details/ps2_ESPN_National_Hockey_Night_USA) of the version for the PlayStation 2.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file header has 256 bytes; a file name is at offset 32. Then come the pictures, one after the other:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 44 | not known; 128 at offset 8 |
| 48 | | the pixels |

Each picture is filled up to a place in the file that is a multiple of 256. A pixel has 2 bytes: red in bits 0 to 4, green in 5 to 9, blue in 10 to 14. The reader ignores the highest bit.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: no source
- [`Viewer_BIN_MWO3_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_MWO3_BINTEX.java)
- [`Plugin_BIN_MWO3`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_MWO3.java)
