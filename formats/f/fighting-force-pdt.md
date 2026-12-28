---
id: fighting-force-pdt
name: "Fighting Force PDT textures"
also_known_as: []
kinds: ["texture"]
extensions: ["pdt"]
mime_types: []
platforms: ["Windows"]
developers: ["Core Design"]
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
needs: ["date", "samples", "specification"]
---

# Fighting Force PDT textures

Plain 16-bit textures of the game Fighting Force. A file is a chain of pictures.

## How to recognise it

There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PDT_PDTTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PDT_PDTTEX.java) and [`Plugin_PDT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PDT.java)

## Samples

None recorded yet.

## Original software

- [Fighting Force](https://archive.org/details/fighting-force-with-music-and-intro-eng-pc.w), Windows, image of the English disc
- [Fighting Force](https://archive.org/details/fighting-force_202408), Windows, the installed game; its folder `WADS` holds the archives of 1997, such as `ALANA.WAD` and `CHARS11.WAD`
- [Fighting Force](https://archive.org/details/fighting-force-pc-cd-1997), Windows, 1997, a version that runs without being installed; perhaps a changed copy

None of them was opened for this page.

## Related formats

- [Fighting Force PBL texture](../f/fighting-force-pbl.md): textures with a palette from the same game

## Technical specification

Each picture has a header of 32 bytes. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | not known |
| 8 | 24 | 0 |
| 32 | | the pixels, 2 bytes each |

A pixel has red in bits 0 to 4, green in 5 to 9, blue in 10 to 14 and opacity in 15, as on the PlayStation. A picture of 8 × 8 has no pixels; the reader takes it for filling.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Fighting_Force>
- [`Viewer_PDT_PDTTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PDT_PDTTEX.java)
- [`Plugin_PDT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PDT.java)
