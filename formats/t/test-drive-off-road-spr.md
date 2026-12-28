---
id: test-drive-off-road-spr
name: "Test Drive: Off-Road sprite (.spr)"
also_known_as: ["TMUF"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["Elite Systems"]
first_released: "<=1997"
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

# Test Drive: Off-Road sprite (.spr)

Pictures of the racing game Test Drive: Off-Road for Windows (1997), which Elite Systems made for Accolade. They have 256 colours. The colours aren't in the picture but at the start of the archive that holds it, which has the ending `.tmf`.

## How to recognise it

The picture starts with `SIZE` and has `DATA` at offset 8. The archive starts with `TMUF`, and `PAL ` with a space follows at offset 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.tmf` archives and shows the pictures with their colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_TMF_TMUF_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TMF_TMUF_SPR.java): the picture
- [Game Extractor, `Plugin_TMF_TMUF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TMF_TMUF.java): the archive and its palette

## Samples

None recorded yet.

## Original software

- [Test Drive: Off-Road, demo](https://archive.org/details/Tdordemo), 1997, Windows (13,696,497 bytes)
- [Test Drive: Off-Road](https://archive.org/details/tdor_cdrom), Accolade, 1997, DOS and Windows, disc image
- [Test Drive: Off-Road](https://archive.org/details/tdorcdrom), a later edition of 1999, disc image

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `SIZE` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | `DATA` |
| 12 | width × height | pixels, one byte each, top row first |

**Start of the archive:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TMUF` |
| 4 | 4 | `PAL ` |
| 8 | 1,024 | 256 colours: red, green, blue and opacity |

The opacity is stored the other way round: 0 is solid and 255 is clear.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: [Demo of Test Drive: Off-Road](https://archive.org/details/Tdordemo), 1997
- <https://en.wikipedia.org/wiki/Test_Drive:_Off-Road>
- [Game Extractor, `Viewer_TMF_TMUF_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TMF_TMUF_SPR.java)
- [Game Extractor, `Plugin_TMF_TMUF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TMF_TMUF.java)
