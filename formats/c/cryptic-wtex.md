---
id: cryptic-wtex
name: "Cryptic WTEX texture"
also_known_as: []
kinds: ["texture"]
extensions: ["wtex"]
mime_types: []
platforms: ["Windows"]
developers: ["Cryptic Studios"]
first_released: "<=2009"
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

# Cryptic WTEX texture

Textures of the online game Champions Online. The file is a [DDS](../d/directdraw-surface.md) file behind a header.

## How to recognise it

There is no signature. The first number is the place of the DDS file, which starts with `DDS `.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.hogg` archives of Champions Online and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_HOGG_WTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HOGG_WTEX.java)

## Samples

None recorded yet.

## Original software

- [Champions Online](https://archive.org/details/Champions-Online-2009), Cryptic Studios, 2009, a copy of the installed game made in July 2023, for Windows
- [Champions Online at Steam](https://store.steampowered.com/app/9880/Champions_Online/), for Windows, free to play

None of them was opened for this page. The textures stand inside `.hogg` archives, such as `texture.hogg`.

## Related formats

- [City of Heroes TEXTURE](../c/city-of-heroes-texture.md): textures of the same company, made in a similar way

## Technical specification

Numbers are 4 bytes long, with the low byte first.

| Offset | Meaning |
|---|---|
| 0 | place of the DDS file |
| 4 | not known |
| 8 | height |
| 12 | width |

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Champions_Online>
- [`Viewer_HOGG_WTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HOGG_WTEX.java)
