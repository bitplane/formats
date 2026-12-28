---
id: milestone-pcx
name: "Milestone PCX"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pcx"]
mime_types: []
platforms: ["Windows"]
developers: ["Milestone"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Milestone PCX

A changed form of [PCX](../p/pcx.md) in files that start with the word `Milestone`. The usual PCX header is kept, but the palette comes before the pixels, and the pixels aren't packed.

## How to recognise it

The file starts with `Milestone`, 9 letters. A PCX header with its first byte 10 follows at offset 13.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_MIX_4_PCX_MILESTONE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MIX_4_PCX_MILESTONE.java): the changes to PCX

## Samples

None recorded yet.

## Original software

- [Superbike World Championship](https://archive.org/details/superbike_202103), Windows, 1999, image of the disc; the archives are there as files, such as `Gfx/DUCATI.MIX` (26,735 bytes), `Gfx/COCKPIT.MIX` (222,703 bytes) and `Data/Bikes.mix`

Later games of the same maker; whether they still have such pictures is not proven:

- [Superbike 2000, demo](https://archive.org/details/Superbike2000Demo), Windows
- [Superbike 2000](https://archive.org/details/superbike-2000-pc), Windows, 2000, USA
- [Superbike 2001, demo](https://archive.org/details/superbike), Windows, 2000

None of them was opened for this page.

## Related formats

- [PCX](../p/pcx.md): the format it comes from

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 9 | `Milestone` |
| 9 | 4 | length of the data |
| 13 | 128 | a PCX header |
| 141 | 768 | palette of 256 colours, 3 bytes each |
| 909 | | pixels |

In the PCX header the size comes from the four corner values, as usual: right minus left plus one, and bottom minus top plus one. If the width is odd, the rows have one more pixel.

| Colour planes | Pixels |
|---|---|
| 1 | one byte per pixel, the number of a colour |
| 3 | for each row all bytes of red, then of green, then of blue; the palette is there but not used |

The run packing of PCX isn't used. The reader knows only files with version 5 in the PCX header.

## Open questions and notes

- A search of public code found no other reader.
- The reader takes the palette as blue, green and red, unlike plain PCX. We found nothing to check this against.
- The reader of the pictures names no game, but [Game Extractor's reader of the archives](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MIX_4.java) (`.mix`) names Superbike World Championship.

## Sources

- Date, maker: [Wikipedia: Superbike World Championship](https://en.wikipedia.org/wiki/Superbike_World_Championship_%28video_game%29)
- Game: [Plugin_MIX_4.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MIX_4.java)
- [Game Extractor, `Viewer_MIX_4_PCX_MILESTONE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MIX_4_PCX_MILESTONE.java)
