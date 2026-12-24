---
id: musaic-box-tex
name: "Musaic Box texture"
also_known_as: []
kinds: ["texture"]
extensions: []
mime_types: []
platforms: ["PC"]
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
needs: ["date", "developer", "samples", "original software", "specification"]
---

# Musaic Box texture

Pictures of the game Musaic Box. They have no ending, and their names start with `tex`.

## How to recognise it

There is no signature. The number at 8 is 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_KYRA_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_KYRA_TEX.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 4 | 0 or 1, not known |
| 8 | 4 | 1 |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | width × height × 4 | blue, green, red, opacity |

## Open questions and notes

- The reader says only that the game is for the PC.
- This rests on one reader.

## Sources

- Date: no source
- [`Viewer_DAT_KYRA_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_KYRA_TEX.java)
