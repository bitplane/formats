---
id: jazz-jackrabbit-tiles
name: "Jazz Jackrabbit tiles"
also_known_as: ["BLOCKS.xxx", "BONUSx.000"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["000"]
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

# Jazz Jackrabbit tiles

The tiles that the levels of Jazz Jackrabbit (1994) are built from. A world has one file, `BLOCKS.xxx`, where the ending is the number of the world. It has up to 240 tiles of 32x32 pixels and the palettes. The bonus levels have files named `BONUSx.000` with a background, a palette and 60 tiles.

## How to recognise it

There is no signature. `BLOCKS.xxx` starts with three packed palettes, and each gives 768 bytes with no value above 63. After them come the letters `ok`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenJazz](https://github.com/AlisterT/openjazz) (a new engine for the game) | loads both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Jazz Jackrabbit Tile Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Tile_Format): `BLOCKS.xxx`
- [ModdingWiki: Jazz Jackrabbit RLE compression](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_RLE_compression): how the blocks are packed
- Source: OpenJazz's [`jj1levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/level/jj1levelload.cpp) (`BLOCKS.xxx`), [`jj1bonuslevel.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/bonuslevel/jj1bonuslevel.cpp) (`BONUSx.000`) and [`file.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/io/file.cpp) (unpacking)

## Samples

None recorded yet.

## Original software

Jazz Jackrabbit by Epic MegaGames, 1994, for DOS.

## Related formats

- [Jazz Jackrabbit sprites](../j/jazz-jackrabbit-sprites.md): the figures, which use these palettes
- [Jazz Jackrabbit fonts (.0fn)](../j/jazz-jackrabbit-fonts.md), [Jazz Jackrabbit menu and panel](../j/jazz-jackrabbit-screens.md), [Jazz Jackrabbit planet picture](../j/jazz-jackrabbit-planet.md), [Jazz Jackrabbit cutscene (.0sc)](../j/jazz-jackrabbit-cutscene.md): other graphics of the game
- [Jazz Jackrabbit 2 tile set (.j2t)](../j/jazz-jackrabbit-2-tiles.md): the tiles of the second game, a different format

## Technical specification

Both files are rows of packed blocks. A **packed block** starts with its length (2 bytes, little-endian, not counting itself). Codes follow:

| Code | Meaning |
|---|---|
| 0 | one more byte follows, which is copied; then the block ends |
| 1 to 127 | copy that many bytes |
| 128 to 255 | repeat the next byte; the low 7 bits say how often |

A palette unpacks to 256 colours of 3 bytes, red, green and blue, with values from 0 to 63.

**`BLOCKS.xxx`**

1. The palette of the level, packed.
2. Two palettes for the sky, packed. The game draws it by switching between them.
3. Four sets of tiles. A set starts with the 2 letters `ok`; then come 60 tiles, each packed by itself. A set that isn't used has two spaces (20 20) instead and nothing after them.

A tile unpacks to 1,024 bytes: 32x32 pixels, a byte each, row by row. Colour 127 is clear.

**`BONUSx.000`**

1. The background, packed: 832x20 pixels. OpenJazz uses only the first 512 of each row.
2. The palette, packed.
3. All 60 tiles in one packed block, 32x32 pixels each.

## Open questions and notes

- The ModdingWiki says that an empty set has "the byte $20". OpenJazz reads 2 bytes there, as it does for `ok`.

## Sources

- [ModdingWiki: Jazz Jackrabbit Tile Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Tile_Format)
- [ModdingWiki: Jazz Jackrabbit RLE compression](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_RLE_compression)
- [`jj1levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/level/jj1levelload.cpp)
- [`jj1bonuslevel.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/bonuslevel/jj1bonuslevel.cpp)
- [`file.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/io/file.cpp)
