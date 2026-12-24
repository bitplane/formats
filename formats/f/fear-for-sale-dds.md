---
id: fear-for-sale-dds
name: "Fear for Sale DDS texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dds"]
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

# Fear for Sale DDS texture

Textures of the games Fear for Sale: City of the Past and Fear for Sale: Endless Voyage. They look like [DDS](../d/directdraw-surface.md) files, but the pixels are packed with Snappy and upside down.

## How to recognise it

The header is that of a DDS file. Width and height don't fit the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the games' `.pak` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PAK_EEPAK_3_DDS_DDS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_EEPAK_3_DDS_DDS.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The first 128 bytes are the usual DDS header. All that follows is one Snappy block. The unpacked length is width × height, because the reader knows only DXT5 pictures with a single size. The bottom row comes first.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: no source
- [`Viewer_PAK_EEPAK_3_DDS_DDS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_EEPAK_3_DDS_DDS.java)
