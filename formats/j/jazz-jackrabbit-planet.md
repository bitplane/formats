---
id: jazz-jackrabbit-planet
name: "Jazz Jackrabbit planet picture"
also_known_as: ["PLANET.xxx"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Epic MegaGames"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Jazz Jackrabbit planet picture

A small picture of a planet, with its name, from Jazz Jackrabbit (1994). The game shows it when the player travels to the next world. The files are named `PLANET.xxx`, where the ending is the number of the world.

## How to recognise it

There is no signature. The file has 4,291 bytes plus the length of the name, which is the byte at offset 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenJazz](https://github.com/AlisterT/openjazz) (a new engine for the game) | loads and shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Jazz Jackrabbit Planet Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Planet_Format): the whole layout
- Source: OpenJazz's [`jj1planet.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/planet/jj1planet.cpp)

## Samples

None recorded yet.

## Original software

Jazz Jackrabbit by Epic MegaGames, 1994, for DOS.

## Related formats

- [Jazz Jackrabbit sprites](../j/jazz-jackrabbit-sprites.md), [Jazz Jackrabbit tiles](../j/jazz-jackrabbit-tiles.md), [Jazz Jackrabbit fonts (.0fn)](../j/jazz-jackrabbit-fonts.md), [Jazz Jackrabbit menu and panel](../j/jazz-jackrabbit-screens.md), [Jazz Jackrabbit cutscene (.0sc)](../j/jazz-jackrabbit-cutscene.md): other graphics of the game

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the planet, little-endian |
| 2 | 1 | length of the name, *n* |
| 3 | *n* | name |
| 3 + *n* | 768 | palette: 256 colours of red, green and blue, with values from 0 to 63 |
| 771 + *n* | 3,520 | 64x55 pixels, a byte each, row by row from the top |

Nothing is packed, unlike in most files of the game. OpenJazz treats colour 0 as clear.

## Open questions and notes

None recorded yet.

## Sources

- [ModdingWiki: Jazz Jackrabbit Planet Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Planet_Format)
- [`jj1planet.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/planet/jj1planet.cpp)
