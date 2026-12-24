---
id: alice-greenfingers-gfx
name: "Alice Greenfingers GFX picture"
also_known_as: ["1XFG"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["gfx"]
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
needs: ["date", "samples", "specification", "documentation", "original software"]
---

# Alice Greenfingers GFX picture

Pictures of the PC games Alice Greenfingers and Alice Greenfingers 2. The file is a chain of named blocks. The names are written backwards.

## How to recognise it

The file starts with `1XFG`, which is "GFX1" backwards. `CSED` follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows files with plain pixels; doesn't read the ones that hold JPEG data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_GFX_1XFG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GFX_1XFG.java): the blocks and the pixels

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

After `1XFG` come blocks. Each has a name of 4 bytes, a length of 4 bytes (low byte first) and then its data.

| Name in the file | Read backwards | Holds |
|---|---|---|
| `CSED` | DESC | a description, 32 bytes long in the first block |
| `OFNI` | INFO | width, height and bits per pixel, 4 bytes each; the rest isn't known |
| `EGMI` | IMGE | the pixels |
| `GEPJ` | JPEG | JPEG data without its header |
| `LBTC` | CTBL | not known |
| `1PIM` | MIP1 | not known |

Pixels go by the bits per pixel, top row first:

- 16: 5 bits of blue in the lowest bits, 6 of green, 5 of red
- 24: red, green, blue
- 32: red, green, blue, opacity

## Open questions and notes

- What has to be put before the data in `GEPJ` to get a JPEG file isn't in the source.
- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_GFX_1XFG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GFX_1XFG.java)
