---
id: europe-racer-img
name: "Europe Racer IMG picture"
also_known_as: []
kinds: ["texture"]
extensions: ["img", "ind"]
mime_types: []
platforms: ["Windows"]
developers: ["Davilex"]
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
needs: ["date", "samples", "specification"]
---

# Europe Racer IMG picture

Pictures with 256 colours from the racing game Europe Racer. They lie in an `.img` archive that needs an `.ind` file with the list.

## How to recognise it

There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the pictures, with a palette that the user picks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_IMG_9_IMGTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IMG_9_IMGTEX.java) and [`Plugin_IMG_9`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IMG_9.java)

## Samples

None recorded yet.

## Original software

- [Europe Racer 1.0.0.31](https://archive.org/details/Davilex_Europe_Racer_Xposiv) (Windows, British edition by Xplosiv, 2003). It was not opened for this page.

## Related formats

- [D3D mesh (Europe Racer)](../e/europe-racer-d3d.md): the 3D models in the same archives

## Technical specification

Numbers have the low byte first. The `.ind` file starts with the number of files (2 bytes). There are two kinds of lists. In the short one, each entry is only the place of the file (4 bytes) and the files are plain. In the long one, each entry has a name of 20 bytes and the place, and each file starts with its unpacked length (4 bytes) and is packed with zlib.

| Offset in the picture | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | not known |
| 8 | | the pixels, one byte each |

The palette isn't in the picture. Where it is isn't known.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://psxdatacenter.com/games/P/E/SLES-03415.html>
- [`Viewer_IMG_9_IMGTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IMG_9_IMGTEX.java)
- [`Plugin_IMG_9`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_IMG_9.java)
