---
id: spec-ops-covert-assault-spr
name: "Spec Ops: Covert Assault SPR sprites"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["spr", "psx"]
mime_types: []
platforms: ["PlayStation"]
developers: ["Runecraft"]
first_released: "<=2001"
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

# Spec Ops: Covert Assault SPR sprites

Sprites of the PlayStation game Spec Ops: Covert Assault. A sprite is a pair of files with the same name: the `.spr` file has the list of frames, the `.psx` file has the palette and the pixels.

## How to recognise it

Neither file has a signature. The length of a `.spr` file can be divided by 24, and its first number is 32 or 512.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the frames, if both files are in the archive it opened |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_WAD_21_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_21_SPR.java): both files

## Samples

None recorded yet.

## Original software

- [Spec Ops: Covert Assault](https://archive.org/details/psx_specopca) (Take-Two, 2001, PlayStation): the disc for the USA

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**The `.spr` file** has one entry of 24 bytes for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the pixels in the `.psx` file |
| 4 | 6 | 0 |
| 10 | 1 | width |
| 11 | 1 | height |
| 12 | 4 | meaning not known |
| 16 | 4 | 0 |
| 20 | 4 | meaning not known |

A frame whose place is the end of the `.psx` file is empty, whatever its width and height say.

**The `.psx` file** starts with the palette. If the first frame starts at 32, it has 16 colours and the pixels have 4 bits; otherwise it has 256 colours and the pixels have 8 bits. A colour has 2 bytes: red in bits 0–4, green in bits 5–9, blue in bits 10–14 and one more bit, 15, which Game Extractor takes as opacity.

The pixels are numbers of colours, top row first, not packed. With 4 bits, the low half of a byte is the left pixel.

## Open questions and notes

- A search of public code found no other reader.
- The ending `.psx` is also used for many other things on the PlayStation.

## Sources

- [Game Extractor, `Viewer_WAD_21_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_21_SPR.java)
- [Spec Ops: Covert Assault on archive.org](https://archive.org/details/psx_specopca): maker and year
