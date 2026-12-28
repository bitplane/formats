---
id: pacific-warriors-q
name: "Pacific Warriors Q textures"
also_known_as: []
kinds: ["texture"]
extensions: ["q"]
mime_types: []
platforms: ["Windows"]
developers: ["InterActive Vision"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the European edition of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Pacific Warriors Q textures

Textures of the game Beyond Pearl Harbor: Pacific Warriors. All pictures of a file have the same size, 128 × 128 pixels with 256 colours.

## How to recognise it

There is no signature. The first number is the count of pictures, and the pictures fill the end of the file with 17,152 bytes each.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.q` files and shows and replaces the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_Q_QTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_Q_QTEX.java) and [`Plugin_Q`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_Q.java)

## Samples

None recorded yet.

## Original software

- [Beyond Pearl Harbor: Pacific Warriors](https://archive.org/details/BeyondPearlHarborPacificWarriorsGame), Windows, 2001, American edition by ValuSoft
- [Beyond Pearl Harbor: Pacific Warriors](https://archive.org/details/Nova_BeyondPearlHarborPacificWarriors_USA), Windows, USA
- [Pacific Warriors](https://archive.org/details/pacificwarriors_2000_multi), Windows, 2000, European edition in six languages; a separate file beside the disc image is not from the maker

## Related formats

None known.

## Technical specification

The file starts with the number of pictures (4 bytes, the low byte first). Then comes data that the reader doesn't know, at least 8 bytes for each picture. The pictures are at the end of the file, so they start at the length of the file minus 17,152 times their number.

A picture has 16,384 bytes with the numbers of the colours and then 256 colours of red, green and blue.

## Open questions and notes

- This rests on one reader.

## Sources

- Date, maker: [Pacific Warriors at archive.org](https://archive.org/details/pacificwarriors_2000_multi)
- [`Viewer_Q_QTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_Q_QTEX.java)
- [`Plugin_Q`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_Q.java)
