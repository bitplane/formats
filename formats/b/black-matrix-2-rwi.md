---
id: black-matrix-2-rwi
name: "Black Matrix 2 RWI picture"
also_known_as: ["RWI"]
kinds: ["raster", "texture"]
extensions: ["rwi"]
mime_types: []
platforms: ["PlayStation 2"]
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

# Black Matrix 2 RWI picture

Pictures with 8 bits per pixel from the PlayStation 2 game Black Matrix 2.

## How to recognise it

The file starts with `RWI` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PAC_2_RWI_RWI.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAC_2_RWI_RWI.java): header, palette and pixels

## Samples

None recorded yet.

## Original software

- [Black Matrix II](https://archive.org/details/ps-2-c-00000-black-matrix-ii-japan-ps-2-classic) (PlayStation 2, Japanese). Changed copy: packed again to run on the PlayStation 3, by its title; no unchanged copy was found

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | `RWI ` |
| 4 | 258 |
| 8 | 16 bytes; among them the numbers 8 and 256 |
| 24 | width |
| 28 | height |
| 32 | 1 |
| 36 | place of the palette, 48 |
| 40 | place of the pixels, 1072 |

The palette has 256 colours of four bytes: red, green, blue, opacity. A pixel is one byte. The top row comes first.

## Open questions and notes

- 8 and 256 fit the bits per pixel and the number of colours. The reader doesn't use them.
- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_PAC_2_RWI_RWI.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAC_2_RWI_RWI.java)
