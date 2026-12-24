---
id: jazz-jackrabbit-sprites
name: "Jazz Jackrabbit sprites"
also_known_as: ["SPRITES.xxx", "MAINCHAR.000", "BONUS.000"]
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

# Jazz Jackrabbit sprites

The moving figures of Jazz Jackrabbit (1994), a platform game for DOS. Each world has a file `SPRITES.xxx`, where the ending is the number of the world. `MAINCHAR.000` has the sprites that all worlds share, and `BONUS.000` has the pictures and letters of the bonus levels in a layout of its own.

## How to recognise it

There is no signature. Go by the names of the files.

## Versions and variants

| File | Start of the file | Entries |
|---|---|---|
| `SPRITES.xxx` | number of sprites and two lists of offsets | sprites of 4 interlaced pictures, with or without a mask |
| `MAINCHAR.000` | 2 bytes | the same |
| `BONUS.000` | two counts | sprites as plain pixels or with a mask, then letters |

A sprite that is empty in the file of a world is taken from `MAINCHAR.000`, and the other way round.

## What opens it

| Program | What it does |
|---|---|
| [OpenJazz](https://github.com/AlisterT/openjazz) (a new engine for the game) | loads all three kinds of file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Jazz Jackrabbit Sprite Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Sprite_Format): the files of the worlds. The page is marked as unfinished
- [ModdingWiki: Jazz Jackrabbit Bonus Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Bonus_Format): `BONUS.000`
- Source: OpenJazz's [`jj1levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/level/jj1levelload.cpp) (worlds), [`jj1bonuslevel.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/bonuslevel/jj1bonuslevel.cpp) (bonus levels) and [`file.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/io/file.cpp) (the pixels)

## Samples

None recorded yet.

## Original software

Jazz Jackrabbit by Epic MegaGames, 1994, for DOS.

## Related formats

- [Jazz Jackrabbit tiles](../j/jazz-jackrabbit-tiles.md): the tiles, and the palettes that the sprites use
- [Jazz Jackrabbit fonts (.0fn)](../j/jazz-jackrabbit-fonts.md), [Jazz Jackrabbit menu and panel](../j/jazz-jackrabbit-screens.md), [Jazz Jackrabbit planet picture](../j/jazz-jackrabbit-planet.md), [Jazz Jackrabbit cutscene (.0sc)](../j/jazz-jackrabbit-cutscene.md): other graphics of the game

## Technical specification

Numbers are little-endian. Pixels are bytes, and the palette is that of the world's tiles. These files aren't packed.

**Start of `SPRITES.xxx`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of sprites, *n* |
| 2 | *n* | horizontal offset of each sprite. OpenJazz multiplies it by 4 |
| 2 + *n* | *n* | vertical offset of each sprite |

The entries follow, one after another. `MAINCHAR.000` has only 2 bytes before its entries.

The number *n* and the offsets cover the sprites of both files. Entry *i* of both files belongs to sprite *i*, counted from 0. The one in `SPRITES.xxx` is used if both files have it. Sprites after the end of the file are empty.

**An entry**

If the first 2 bytes are FF FF, there is no sprite and the entry ends there. Otherwise:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width divided by 4 |
| 2 | 2 | height |
| 4 | 2 | size of the mask, or of one of the 4 pictures. For a mask it can be more than width/4 × height, see below |
| 6 | 2 | size of a list with 2 bytes for each row. 0 means that the sprite has no mask |
| 8 | 2 | number of drawn pixels divided by 4. FFFF if there is no mask |

**Without a mask** four pictures follow, each of width/4 × height bytes. The first has the pixels of columns 0, 4, 8 and so on, the second those of columns 1, 5, 9, then 2, 6, 10 and 3, 7, 11. Colour 254 is clear.

**With a mask** the list of rows comes first; a reader can skip it. It counts the drawn pixels up to each row. Then comes the mask, with one byte for each 4 pixels in a row, row by row from the top. Only its low 4 bits count, and the lowest is the leftmost pixel. A set bit is a pixel that is drawn. The drawn pixels follow in four groups in the same order of columns, each row by row: first all drawn pixels of columns 0, 4, 8 and so on. There are 4 times as many as the number at offset 8 says.

A mask can have more rows than the height says. The ModdingWiki calls this extra height, which is added at the bottom, and gives the size at offset 4 as the sign of it. OpenJazz doesn't look at that size and always takes one row more than the height.

Each mask byte that isn't 0 seems to have a byte in all four groups, since the ModdingWiki says that the value 254 is stored for a pixel of the four that isn't drawn. OpenJazz reads a byte for each set bit only, and passes over any byte with the value 254 on the way.

**`BONUS.000`**

The file starts with the number of all entries (2 bytes) and the number of sprites among them (2 bytes). The rest are letters.

| Offset | Size | Meaning, for a sprite |
|---|---|---|
| 0 | 2 | width. Divided by 4 if there is a mask |
| 2 | 2 | height |
| 4 | 2 | number of drawn pixels divided by 4. FFFF if there is no mask |
| 6 | 2 | size of the picture or mask. The ModdingWiki gives (height + 1) × width/4 for a mask, so one row more than the height; OpenJazz reads only as many rows as the height says, and uses this size to find the next sprite |

A sprite without a mask is plain: width × height bytes, row by row. One with a mask has the mask and then the drawn pixels, as above, with 0 in place of 254. Colour 0 is clear. One sprite has the width 0 and the height 1, and ends after its 8 bytes; its size at offset 4 is 0 and not FFFF.

A letter has its width (2 bytes), its height (2 bytes), the size of one of its pictures (4 bytes: the width rounded up to a multiple of 4, times the height, divided by 4), then the four pictures. OpenJazz treats colour 254 as clear in letters.

## Open questions and notes

- The meaning of the first 2 bytes of `MAINCHAR.000` isn't given by either source.

## Sources

- [ModdingWiki: Jazz Jackrabbit Sprite Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Sprite_Format)
- [ModdingWiki: Jazz Jackrabbit Bonus Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Bonus_Format)
- [`jj1levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/level/jj1levelload.cpp)
- [`jj1bonuslevel.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/bonuslevel/jj1bonuslevel.cpp)
- [`file.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/io/file.cpp)
