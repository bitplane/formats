---
id: spore-raster
name: "Spore raster texture"
also_known_as: ["RAST"]
kinds: ["texture"]
extensions: ["raster", "rast"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Maxis"]
first_released: "2008"
date_basis: "release of Spore, September 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Spore raster texture

A texture of the game Spore by Maxis. It is a short header followed by the picture in several sizes, in a form that graphics cards can read.

## How to recognise it

The first 32-bit number is 1. The file has no letters as a mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SporeModder FX](https://github.com/emd4600/SporeModder-FX) | an open program (Java) for changing Spore; shows the texture and converts it to and from [DDS](../d/directdraw-surface.md) |

## Documentation

- [SporeModder FX, `RasterTexture.java`](https://github.com/emd4600/SporeModder-FX/blob/7fd05bc39da374d34704933dc89fe16ddd6e3b0e/src/sporemodder/file/raster/RasterTexture.java): reader and writer
- [SporeModder FX, `RasterConverter.java`](https://github.com/emd4600/SporeModder-FX/blob/7fd05bc39da374d34704933dc89fe16ddd6e3b0e/src/sporemodder/file/raster/RasterConverter.java): from and to DDS

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): what the texture is converted to

## Technical specification

All numbers have 32 bits with the low byte first, by the names of the functions in the reader.

| Number | Meaning |
|---|---|
| 1 | always 1 |
| 2 | width |
| 3 | height |
| 4 | how many sizes of the picture follow |
| 5 | pixel width, 8 |
| 6 | texture format |

Then comes each size of the picture: its length in bytes and its data.

## Open questions and notes

The program was not opened for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/Spore_(2008_video_game)>
- [SporeModder FX, `RasterTexture.java`](https://github.com/emd4600/SporeModder-FX/blob/7fd05bc39da374d34704933dc89fe16ddd6e3b0e/src/sporemodder/file/raster/RasterTexture.java)
- [SporeModder FX, `RasterConverter.java`](https://github.com/emd4600/SporeModder-FX/blob/7fd05bc39da374d34704933dc89fe16ddd6e3b0e/src/sporemodder/file/raster/RasterConverter.java)
