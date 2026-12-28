---
id: screamer-2-bkk
name: "Screamer 2 and Screamer Rally BKK pictures"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bkk"]
mime_types: []
platforms: ["DOS"]
developers: ["Milestone"]
first_released: "<=1996"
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

# Screamer 2 and Screamer Rally BKK pictures

Pictures with 256 colours from the racing games Screamer 2 and Screamer Rally.

## How to recognise it

The file starts with the letters `VK56` or `V652`, followed by the number 256 in 4 bytes.

## Versions and variants

- `VK56`: the palette has 16-bit colours
- `V652`: the palette has 24-bit colours

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_DAT_107_BKK_VK56.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_107_BKK_VK56.java): the whole layout
- [Wikipedia, "Screamer 2"](https://en.wikipedia.org/wiki/Screamer_2): the maker and the year of the game

## Samples

None recorded yet.

## Original software

- [Screamer 2, demo](https://archive.org/details/Screamer2_1020) (Milestone, published by Virgin Interactive, 1996, DOS)
- [Screamer 2](https://archive.org/details/msdos_Screamer_2_1996) (1996, DOS)
- [Bleifuss 2](https://archive.org/details/bleifuss-2-back-to-games): the German version, in an edition of 2005
- [Bleifuss Rally](https://archive.org/details/srally_202010) (1997): the German version of Screamer Rally

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `VK56` or `V652` |
| 4 | 4 | number of colours: 256 |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | number of bytes of the pixels |
| 20 | 4 | 0 |
| 24 | 512 or 768 | palette |
| after it | | one byte for each pixel, top row first, not packed |

**Palette:** in `VK56` files each colour has 2 bytes: blue in bits 0–4, green in bits 5–10 and red in bits 11–15. In `V652` files it has 3 bytes: red, green, blue.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- [Game Extractor, `Viewer_DAT_107_BKK_VK56.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_107_BKK_VK56.java)
- [Wikipedia, "Screamer 2"](https://en.wikipedia.org/wiki/Screamer_2)
