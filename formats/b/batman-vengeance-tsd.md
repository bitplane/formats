---
id: batman-vengeance-tsd
name: "Batman Vengeance TSD texture"
also_known_as: ["TSD"]
kinds: ["raster", "texture", "animation"]
extensions: ["tsd"]
mime_types: []
platforms: ["Windows"]
developers: ["Ubi Soft Montreal"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the version for Windows"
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

# Batman Vengeance TSD texture

Textures and texture animations of the PC game Batman Vengeance. The header still holds the name of the file the texture was made from.

## How to recognise it

There is no signature. The first number is the file length and the second is 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows textures and the pictures of an animation |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_000_8_TSD.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_8_TSD.java): header, formats and animations

## Samples

None recorded yet.

## Original software

- [Batman: Vengeance, demo](https://archive.org/details/batman-vengeance) (Ubi Soft Montreal, published by Ubi Soft, Windows): from the disc of DVD Gamer, October 2002
- [Batman: Vengeance](https://archive.org/details/batman-vengeance-pc) (Windows): the CD
- [Batman: Vengeance, Spanish version](https://archive.org/details/batman-vengeance-pc-2002-es) (2002, Windows)
- [Manual](https://archive.org/details/batman-pc-uk-manual), British edition

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | file length |
| 4 | 4 | 1 |
| 8 | 4 | kind: 1 = texture, 0 = animation (IFL) |
| 12 | 256 | name of the source file, filled up with zeroes |
| 268 | 4 | width |
| 272 | 4 | height |
| 276 | 12 | not known; one number is 9 and another goes with the kind of palette |
| 288 | 4 | pixel format: 0 = 32 bits, 16 = 8 bits, 8 = 4 bits |
| 292 | 8 | not known |
| 300 | | pixels of a texture |

**Pixels.** The bottom row comes first.

- 32 bits: red, green, blue, opacity
- 8 bits: the pixels, 4 unknown bytes, then 256 colours of four bytes (red, green, blue, opacity)
- 4 bits: two pixels per byte, the first in the low half; then 4 unknown bytes and 16 colours

**Animations.** The number of entries at the end of the file is at 300, and the number of pictures at 308. The pictures follow from 312. Each has a full header of its own, like a file.

## Open questions and notes

- The list at the end of an animation probably gives the order and times. The reader doesn't use it.
- A search of public code found no other reader.

## Sources

- Date, as a limit: [Wikipedia](https://en.wikipedia.org/wiki/Batman:_Vengeance) has the first versions in October 2001 and the one for Windows in September 2002
- [Game Extractor, `Viewer_000_8_TSD.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_8_TSD.java)
