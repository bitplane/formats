---
id: rockos-quest-bmp
name: "Rocko's Quest BMP picture"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Revistronic"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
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

# Rocko's Quest BMP picture

Pictures of the game Rocko's Quest, kept in its `.r3d` archives. The names end in `.bmp`, but they aren't Windows bitmaps.

## How to recognise it

There is no signature. The width and height come first, and then the numbers 32, 0 and 20.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_R3D_ZORRA_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_R3D_ZORRA_BMP.java): the header and the pixels

## Samples

None recorded yet.

## Original software

- [Rocko's Quest](https://archive.org/details/rockos.-quest) (Revistronic, Windows)
- [Grouch](https://archive.org/details/grouch_202211) (Big City Games, 2000, Windows): the same game under another name
- [Grouch, in Polish](https://archive.org/details/play-cd-08-2002.w), on the disc of the magazine Play, 8/2002: `pelne/Grouch_full_PL.EXE`

None of them was opened for this page.

## Related formats

- [BMP](../b/bmp.md): the Windows bitmap, which has the same ending

## Technical specification

Numbers have the low byte first and take 4 bytes.

| Offset | Meaning |
|---|---|
| 0 | width |
| 4 | height |
| 8 | bits per pixel: 32 |
| 12 | 0 |
| 16 | 20, the size of this header |
| 20 | pixels |

Each pixel has 4 bytes: blue, green, red, and a transparency. The last one is the wrong way round compared with most formats: 0 is solid and 255 is clear. The top row comes first, and nothing is packed.

## Open questions and notes

- A search of public code found no other reader.
- `Rockos.Quest.zip` on archive.org has the archives in the folder `Rocko's Quest/RData/Cast`, such as `Agg.r3d` and `Grouch.r3d`. The pictures are inside such archives.

## Sources

- [Game Extractor, `Viewer_R3D_ZORRA_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_R3D_ZORRA_BMP.java)
- [Grouch on archive.org](https://archive.org/details/grouch_202211): maker, year, and that both names are one game
