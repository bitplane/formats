---
id: shadow-of-rome-oim
name: "Shadow of Rome OIM3 pictures"
also_known_as: []
kinds: ["raster", "texture", "document, catalogue or container"]
extensions: ["oim"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Capcom"]
first_released: "<=2004"
date_basis: "sourced limit: the dates of the files on the European disc"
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

# Shadow of Rome OIM3 pictures

Files with several textures and their palettes, from the PlayStation 2 game Shadow of Rome. A list at the start has one entry for each picture and each palette.

## How to recognise it

The file starts with `OIM3`, and the next 4 bytes are the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | takes the pictures out and shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Plugin_OIM_OIM3.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_OIM_OIM3.java): the header and the list
- [Game Extractor, `Viewer_OIM_OIM3_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_OIM_OIM3_IMG.java): the pixels and the palettes

## Samples

None recorded yet.

## Original software

- [Shadow of Rome](https://archive.org/details/shadow-of-rome-europe-australia-en-fr-de-es-it), PlayStation 2, Europe and Australia, in five languages: the disc. The pictures are not named in its list; it has three large files, `IMAGE0.IMG` to `IMAGE2.IMG`

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `OIM3` |
| 4 | 4 | length of the file |
| 8 | 4 | meaning not known |
| 12 | 4 | number of pictures |
| 16 | 4 | place of the first data; divided by 16, less 1, it gives the number of entries |

The list starts at offset 16, so the first field of its first entry is the number just named. Each entry has 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the data, from the start of the file |
| 4 | 4 | number of bytes |
| 8 | 1 | width as a power of 2; for a palette, the number of colours as a power of 2 |
| 9 | 1 | height as a power of 2 |
| 10 | 2 | 0 = palette, 19 = picture with one byte for each pixel, 20 = picture with half a byte |
| 12 | 4 | meaning not known |

The pictures come first in the list, then the palettes: the first picture takes the entry whose number (counted from 0) stands at offset 12, the second picture the one after it, and so on.

**Pixels:** numbers of colours, top row first, not packed. With half a byte for each pixel, the low half is the left one.

**Palette:** 4 bytes for each colour: red, green, blue and opacity, with 128 for solid.

## Open questions and notes

- A search of public code found no other reader.
- Game Extractor doesn't put the palettes with 256 colours into another order, as many other PlayStation 2 formats need.
- The reader calls the number at offset 12 a count of palettes, but uses it as the number of the first palette's entry. That is only right if the pictures come first, one for each palette.

## Sources

- Date: <https://archive.org/details/shadow-of-rome-europe-australia-en-fr-de-es-it> (the list of the disc: the large files are of 9 December 2004)
- [Game Extractor, `Plugin_OIM_OIM3.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_OIM_OIM3.java)
- [Game Extractor, `Viewer_OIM_OIM3_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_OIM_OIM3_IMG.java)
