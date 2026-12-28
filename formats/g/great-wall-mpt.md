---
id: great-wall-mpt
name: "Building the Great Wall of China MPT and JPT pictures"
also_known_as: ["MPT", "JPT"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["mpt", "jpt"]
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
needs: ["date", "samples", "documentation"]
---

# Building the Great Wall of China MPT and JPT pictures

Two small containers from the game Building the Great Wall of China. An `MPT ` file holds pictures with 32 bits per pixel, plain or packed with zlib. A `JPT ` file holds JPEG files.

## How to recognise it

The file starts with `MPT ` or `JPT `, with a space at the end.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures of the kinds `RGBA` and `RGBZ`, and the JPEG files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_P00_PKF_MPT_MPT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P00_PKF_MPT_MPT.java): the `MPT ` file
- [Game Extractor, `Viewer_P00_PKF_JPT_JPT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P00_PKF_JPT_JPT.java): the `JPT ` file

## Samples

None recorded yet.

## Original software

Perhaps a changed copy:

- [Building the Great Wall of China](https://archive.org/details/ab_buildingthegreatwallofchina), Windows, packed again by somebody else in 2012

No unchanged copy was found. It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers are stored with the low byte first.

**`MPT `:** 2 unknown bytes follow the name, then the number of pictures in 2 bytes. Each picture has an entry of 8 bytes: the name of its kind in 4 letters, and its place in 4 bytes.

| Kind | Pixels |
|---|---|
| `RGBA` | 4 bytes: red, green, blue, opacity |
| `RGBZ` | the same, packed with zlib; the reader ignores the opacity |
| `Wi32`, `Pp32`, `P332` | not known |

A picture starts with its width and its height in 4 bytes each. The pixels or the zlib stream follow. The top row comes first.

**`JPT `:** two numbers of 2 bytes follow the name, both 1. Then come entries of 8 bytes with the place and the length of a JPEG file, 4 bytes each. A zero ends the list.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_P00_PKF_MPT_MPT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P00_PKF_MPT_MPT.java)
- [Game Extractor, `Viewer_P00_PKF_JPT_JPT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P00_PKF_JPT_JPT.java)
