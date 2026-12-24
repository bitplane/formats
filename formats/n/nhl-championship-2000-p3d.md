---
id: nhl-championship-2000-p3d
name: "NHL Championship 2000 P3D picture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["p3d", "bmp"]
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

# NHL Championship 2000 P3D picture

Pictures of the PC game NHL Championship 2000. They are made of nested blocks with a number and a length. The same container also holds other data of the game.

## How to recognise it

The file starts with the bytes 04 FF (hex), and the next 4 bytes are the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_P3D_NHLChampionship2000.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P3D_NHLChampionship2000.java): whole files
- [Game Extractor, `Viewer_P3D_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P3D_BMP.java): single pictures taken out of them

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Each block starts with a kind in 2 bytes and a length in 4 bytes. The length counts these 6 bytes. A name is one byte for the length and then the letters.

| Kind (hex) | Holds |
|---|---|
| FF04 | the whole file |
| 3041 | a picture: a name, two numbers of 4 bytes (640 and 480), a second name, then the blocks below |
| 3010 | size: a name, 4 bytes that are 0, then width, height and bits per pixel (8), 2 bytes each |
| 3011 | palette: 256 colours of 3 bytes, red, green, blue |
| 3012 | pixels: one byte each, the number of a colour, bottom row first |
| 3019 | also a size, with the same parts as 3010 |

The reader steps over all other kinds. Nothing is packed.

## Open questions and notes

- A search of public code found no other reader.
- What 640 and 480 stand for isn't said. The size of the picture is the one in block 3010.

## Sources

- Date: no source
- [Game Extractor, `Viewer_P3D_NHLChampionship2000.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P3D_NHLChampionship2000.java)
- [Game Extractor, `Viewer_P3D_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P3D_BMP.java)
