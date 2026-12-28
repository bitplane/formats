---
id: doctor-who-emtr
name: "Doctor Who: The Adventure Games EMTR texture"
also_known_as: ["EMTR"]
kinds: ["raster", "texture"]
extensions: ["emtr"]
mime_types: []
platforms: ["Windows"]
developers: ["Sumo Digital"]
first_released: "<=2010"
date_basis: "sourced limit: the first of the games came out in June 2010, [Wikipedia](https://en.wikipedia.org/wiki/Doctor_Who%3A_The_Adventure_Games)"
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

- [Doctor Who: The Adventure Games](https://archive.org/details/doctor_who_the_adventure_games), BBC, 2010 and 2011, the installers of all episodes for Windows
- [Press copy of August 2010](https://archive.org/details/dw-tag-press-copy-august-2010), for Windows and macOS
- [City of the Daleks](https://archive.org/details/installer-cityofthe-daleks), 2010, for macOS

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

- Date: the first of the games came out in June 2010, [Wikipedia](https://en.wikipedia.org/wiki/Doctor_Who%3A_The_Adventure_Games)
- [Game Extractor, `Viewer_EPC_EMDF_EMTR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_EPC_EMDF_EMTR.java)
