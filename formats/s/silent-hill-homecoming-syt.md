---
id: silent-hill-homecoming-syt
name: "Silent Hill: Homecoming SYT textures"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["syt"]
mime_types: []
platforms: ["Windows"]
developers: ["Double Helix Games"]
first_released: "<=2008"
date_basis: "sourced limit: the year of the Windows version"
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

# Silent Hill: Homecoming SYT textures

Textures of the game Silent Hill: Homecoming. The file has a header of 128 bytes with the size and the name of the source file, then the pixels as the graphics card takes them.

## How to recognise it

The file starts with the letters `SYT` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest size of a texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PAK_PAK_13_SYT_SYT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_PAK_13_SYT_SYT.java): the whole layout

## Samples

None recorded yet.

## Original software

- [Silent Hill: Homecoming, files from Steam](https://archive.org/details/silent-hill-homecoming-oct-2008-steam2) (Konami, October 2008, Windows)

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `SYT` and a zero byte |
| 4 | 4 | 0 |
| 8 | 4 | 1, meaning not known |
| 12 | 4 | 0 |
| 16 | 4 | 1, meaning not known |
| 20 | 8 | 0 |
| 28 | 4 | width |
| 32 | 4 | height |
| 36 | 4 | 1, meaning not known |
| 40 | 4 | number of sizes (mipmaps) |
| 44 | 4 | 2, meaning not known |
| 48 | 4 | kind of pixels |
| 52 | 32 | name of the source file, filled up with zeros |
| 84 | 4 | width again |
| 88 | 4 | height again |
| 92 | 4 | 0 |
| 96 | 8 | 2 and 2, meaning not known |
| 104 | 24 | 0 |
| 128 | | pixels, largest size first |

| Kind | Pixels |
|---|---|
| 0 | red, green, blue, opacity, one byte each |
| 1 | DXT1 |
| 3 | DXT3 |
| 5 | DXT5 |

Rows go from top to bottom.

## Open questions and notes

- A search of public code found no other reader.
- The textures are inside `.PAK` archives. The files from Steam have them in folders such as `19001_1/Engine/pak/pc`, for example `M15_045_010_77.PAK`.

## Sources

- [Game Extractor, `Viewer_PAK_PAK_13_SYT_SYT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_PAK_13_SYT_SYT.java)
- <https://en.wikipedia.org/wiki/Silent_Hill:_Homecoming>: maker and year
