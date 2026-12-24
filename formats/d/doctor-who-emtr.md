---
id: doctor-who-emtr
name: "Doctor Who: The Adventure Games EMTR texture"
also_known_as: ["EMTR"]
kinds: ["raster", "texture"]
extensions: ["emtr"]
mime_types: []
platforms: ["Windows"]
developers: ["Sumo Digital"]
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

# Doctor Who: The Adventure Games EMTR texture

Textures from the Doctor Who adventure games by Sumo Digital, such as City of the Daleks. The pixels are DXT blocks.

## How to recognise it

The file starts with `EMTR`. The files come from archives with the ending `.epc`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest level |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_EPC_EMDF_EMTR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_EPC_EMDF_EMTR.java): the header

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT blocks

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `EMTR` |
| 4 | 4 | length of the file |
| 8 | 12 | not known |
| 20 | 4 | place of the pixels, 144 |
| 24 | 92 | not known |
| 116 | 2 | width |
| 118 | 2 | height |
| 120 | 4 | not known |
| 124 | 4 | length of the pixels with all levels |

The pixel format isn't read from the header. If the picture has more pixels than bytes, the reader takes it for DXT1, otherwise for DXT5.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_EPC_EMDF_EMTR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_EPC_EMDF_EMTR.java)
