---
id: emperors-tomb-mt2
name: "Indiana Jones and the Emperor's Tomb MT2 texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["mt2"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["The Collective"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification", "documentation"]
---

# Indiana Jones and the Emperor's Tomb MT2 texture

Textures of the PlayStation 2 version of the game Indiana Jones and the Emperor's Tomb, kept in its `.pak` archives.

## How to recognise it

The first 32 bytes hold the name of the texture. The number at offset 56 is 71, 72 or 73.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures with a palette; those with 4 bits only in grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PAK_73_MT2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_73_MT2.java): the whole layout, and an unfinished attempt at the kind with 4 bits

## Samples

None recorded yet.

## Original software

- Changed copy: [the PlayStation 2 version](https://archive.org/details/indiana-jones-and-the-emperors-tomb-1_202608), an unofficial edition translated into Russian. No unchanged copy of this version was found.
- [Windows version](https://archive.org/details/indiana-jones-and-the-emperors-tomb-europe-en-fr-de-es-it) (European edition, 2003), also at [Steam](https://store.steampowered.com/app/560430) and [GOG](https://www.gog.com/en/game/indiana_jones_and_the_emperors_tomb)

None of them was opened for this page. Whether the Windows version has files of this kind is not known.

## Related formats

- [TIM2](../t/tim2.md): another texture format of the PlayStation 2

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | name, filled up with zeros |
| 32 | 4 | width |
| 36 | 4 | height |
| 40 | 4 | 0 |
| 44 | 4 | not known: 0, 1 or 4 |
| 48 | 4 | length of palette and pixels |
| 52 | 4 | not known, 8 |
| 56 | 4 | kind of pixels |
| 60 | 4 | not known, 1 |
| 64 | | palette and pixels |

| Kind | Pixels |
|---|---|
| 71 | 4 bits, stored in the order of the console's graphics memory |
| 72 | 8 bits with a palette, plain rows |
| 73 | 8 bits with a palette; in the order of the graphics memory if both width and height are over 16, else plain rows |

**Palette** (kinds 72 and 73): 256 colours of 4 bytes, red, green, blue and opacity. The opacity goes only to 128, so a reader doubles it. In each group of 32 colours the second and the third eight are swapped.

**Kind 71.** After the pixels there seem to be two colours of 2 bytes for each block of 8 × 4 pixels, and the 4 bits of a pixel choose a step between the two. The reader's author tried this and left it switched off because the result wasn't right, so the pixels appear in grey.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Indiana_Jones_and_the_Emperor%27s_Tomb>
- [Game Extractor, `Viewer_PAK_73_MT2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_73_MT2.java)
