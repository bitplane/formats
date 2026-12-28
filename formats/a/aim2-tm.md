---
id: aim2-tm
name: "A.I.M. 2 TM texture"
also_known_as: ["TM"]
kinds: ["raster", "texture"]
extensions: ["tm"]
mime_types: []
platforms: ["Windows"]
developers: ["SkyRiver Studios"]
first_released: "<=2007"
date_basis: "sourced limit: the release date of the game at Steam"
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

# A.I.M. 2 TM texture

Textures of the PC game A.I.M. 2: Clan Wars, from its `SGMF` archives.

## How to recognise it

There is no signature. The third number of the file is 21 or 22 and the fourth is 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest level |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PAK_SGMF_TM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_SGMF_TM.java): the header and both formats

## Samples

None recorded yet.

## Original software

The game is still sold:

- [A.I.M. 2: Clan Wars](https://www.gog.com/en/game/aim_2_clan_wars) at GOG
- [A.I.M. 2: Clan Wars](https://store.steampowered.com/app/289180) at Steam

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | width |
| 0x04 | height |
| 0x08 | 21 or 22 |
| 0x0C | 2 |
| 0x10 | format: 1 = DXT5, 0 = 16 bits |
| 0x14 | number of levels |
| 0x18 | 52 bytes, zero |
| 0x4C | pixels of the largest level, top row first |

A 16-bit pixel has 4 bits each for blue, green, red and opacity, from the lowest bits up.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: [A.I.M. 2: Clan Wars](https://store.steampowered.com/app/289180) at Steam: 18 August 2007
- [Game Extractor, `Viewer_PAK_SGMF_TM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_SGMF_TM.java)
