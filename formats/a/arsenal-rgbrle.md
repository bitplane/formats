---
id: arsenal-rgbrle
name: "Arsenal Extended Power RGBRLE picture"
also_known_as: ["RGBRLE"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["rgbrle"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Arsenal Extended Power RGBRLE picture

Run-packed pictures with 24-bit colours and transparent parts, from the PC game Arsenal Extended Power.

## How to recognise it

There is no signature. The ending is the only hint.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_RGB_RGBRLE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RGB_RGBRLE.java): the header and the runs

## Samples

None recorded yet.

## Original software

Not found. archive.org has only a copy with changed program files and a translation into Portuguese, not linked here.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width, low byte first |
| 2 | 2 | height, low byte first |
| 4 | 4 | not known; the source notes the bytes 156, 255, 136, 255 |
| 8 | | runs, up to the end of the file |

A run starts with a control byte. The two highest bits say what follows. The six low bits plus 1 are the number of pixels:

| Control byte | Meaning |
|---|---|
| 00 to 3F | transparent pixels; no data follows |
| 40 to 7F | one colour follows (red, green, blue), used for all pixels |
| 80 to BF | one byte for each pixel, a grey value |
| C0 to FF | three bytes for each pixel: red, green, blue |

Pixels go from left to right and from the top row down. The runs are not tied to rows.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_RGB_RGBRLE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RGB_RGBRLE.java)
