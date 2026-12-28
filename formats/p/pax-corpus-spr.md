---
id: pax-corpus-spr
name: "Pax Corpus SPR pictures"
also_known_as: [":PA:"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["Cryo Interactive Entertainment"]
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

# Pax Corpus SPR pictures

Pictures of the game Pax Corpus. Every picture is stored twice, once in full colour and once with a palette.

## How to recognise it

The file starts with `:PA:`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the pictures in full colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_SPR_PA_SPRTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_PA_SPRTEX.java) and [`Plugin_SPR_PA`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SPR_PA.java)

## Samples

None recorded yet.

## Original software

- [Pax Corpus](https://archive.org/details/pax-corpus-ibm-pc-france) (1998, Windows), French
- [Pax Corpus](https://archive.org/details/pax-corpus-eu), European
- [Pax Corpus, beta](https://archive.org/details/redump-id-134467) (15 January 1998, Windows), American

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `:PA:` |
| 4 | 2 | 768, not known |
| 6 | 2 | 256, not known |
| 8 | 8 | 0 and 128, not known |
| 16 | 2,048 | two palettes of 256 colours, 4 bytes each |
| 2,064 | | the pictures |

**Picture:** width, height, 255, 255 and 0, 4 bytes each. Then the pixels with red, green and blue, one byte each. Then the same picture again with one byte for each pixel, and 4 zero bytes.

## Open questions and notes

- The order of the colours in the palettes and which of the two belongs to a picture aren't known. The reader skips them.
- The reader isn't sure of the number after the width; it seems to be the height.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Pax_Corpus>
- [`Viewer_SPR_PA_SPRTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_PA_SPRTEX.java)
- [`Plugin_SPR_PA`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SPR_PA.java)
