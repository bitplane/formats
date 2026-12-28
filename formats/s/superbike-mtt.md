---
id: superbike-mtt
name: "Superbike World Championship MTT textures"
also_known_as: ["MTLB", "PIC", "MTDT"]
kinds: ["raster", "texture", "document, catalogue or container"]
extensions: ["mtt"]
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
needs: ["date", "documentation"]
---

# Superbike World Championship MTT textures

Libraries of materials, pictures and palettes from the PC game Superbike World Championship. A picture inside has no width or height of its own: these are in the materials that use it.

## How to recognise it

The file starts with `MTLB`, and `MTLS` follows at offset 12. Each material and picture inside starts with `MTDT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | takes the pictures out and shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Plugin_MTT_MTLB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MTT_MTLB.java): the three lists and the materials
- [Game Extractor, `Viewer_MTT_MTLB_PIC_MTDT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MTT_MTLB_PIC_MTDT.java): the pixels

## Samples

- Demo, linked below: `GFX/BIKES/BIKES.MTT` (4,963,064 bytes), `RIDERS.MTT` and `SHADOW.MTT` beside it, `GFX/TRACKS/MONZA.MTT` and `MENU/3D/BIKES.MTT`, all of 1998
- Full game, linked below: about 60 files in `Gfx/Bikes` and `Gfx/Tracks`

## Original software

- [Superbike World Championship, demo](https://archive.org/details/SBIKE): files of 1998
- [Superbike World Championship](https://archive.org/details/superbike_201911): the full game, disc image

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MTLB` |
| 4 | 4 | version: 112 |
| 8 | 4 | −1 |
| 12 | 4 | `MTLS` |
| 16 | 4 | length of the block of materials; the next block starts at this number plus 24 |
| 20 | 4 | number of materials |

The list of materials follows. An entry has 40 bytes: the name (32 bytes), the place in the file (4 bytes) and −1 (4 bytes).

The second block starts with the letters `SKIP`, its length (4 bytes; the third block starts this many bytes and 12 more after the start of the second), −1 (4 bytes), the letters `PICL`, 4 bytes without a known meaning and the number of pictures. The same kind of list follows. The third block starts with the letters `PLT`, −1 and the number of palettes, and again has such a list.

**Material:** 188 bytes described below, then the number of its pictures (4 bytes) and 92 more bytes. For each picture there are 108 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | name of the picture |
| 32 | 4 | meaning not known |
| 36 | 4 | width |
| 40 | 4 | height |
| 44 | 4 | perhaps the number of bits for each pixel (8) |
| 48 | 40 | meaning not known |
| 88 | 4 | number of the palette, or −1 for none |
| 92 | 16 | 0 |

The material's fields before the count are `MTDT`, its length less 12 (4 bytes), −1 (4 bytes), a name (32 bytes), 4 bytes without a known meaning, a second name (32 bytes), two numbers of 4 bytes and 100 unknown bytes.

**Picture:** `MTDT`, its length less 12 (4 bytes), −1 (4 bytes), then the pixels, top row first, not packed. With a palette there is one byte for each pixel; without one there are four: blue, green, red and opacity.

**Palette:** 40 bytes that start with `MTDT`, its length less 12, −1, probably the number of palettes (1) and the number of colours (256). Then come 256 colours of 2 bytes: blue in bits 0–4, green in bits 5–10, red in bits 11–15.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- [Game Extractor, `Plugin_MTT_MTLB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MTT_MTLB.java)
- [Game Extractor, `Viewer_MTT_MTLB_PIC_MTDT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MTT_MTLB_PIC_MTDT.java)
- Date and maker: <https://en.wikipedia.org/wiki/Superbike_World_Championship_(video_game)>
