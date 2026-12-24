---
id: jazz-jackrabbit-screens
name: "Jazz Jackrabbit menu and panel"
also_known_as: ["MENU.000", "PANEL.000"]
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

# Jazz Jackrabbit menu and panel

Two files with the still pictures around the game in Jazz Jackrabbit (1994). `MENU.000` has the main menu, the choice of difficulty and a picture for each episode. `PANEL.000` has the strip with the score and the weapon at the bottom of the screen.

## How to recognise it

There is no signature. `MENU.000` starts with a packed block that gives 768 bytes with no value above 63. `PANEL.000` is one packed block.

## Versions and variants

| Release | Blocks in `MENU.000` | Episode pictures |
|---|---|---|
| Shareware and full version | 13 | 6 |
| CD version | 17 | 10 |
| Holiday Hare 1994 and 1995 | 21 | 11 |

## What opens it

| Program | What it does |
|---|---|
| [OpenJazz](https://github.com/AlisterT/openjazz) (a new engine for the game) | loads both files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Jazz Jackrabbit Menu Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Menu_Format): the blocks of `MENU.000` in each release
- [ModdingWiki: Jazz Jackrabbit Panel Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Panel_Format): `PANEL.000`
- [ModdingWiki: Jazz Jackrabbit RLE compression](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_RLE_compression): how the blocks are packed
- Source: OpenJazz's [`mainmenu.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/menu/mainmenu.cpp) and [`gamemenu.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/menu/gamemenu.cpp) (menu), [`jj1levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/level/jj1levelload.cpp) (panel) and [`file.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/io/file.cpp) (unpacking)

## Samples

None recorded yet.

## Original software

Jazz Jackrabbit by Epic MegaGames, 1994, for DOS, and its Holiday Hare releases.

## Related formats

- [Jazz Jackrabbit sprites](../j/jazz-jackrabbit-sprites.md), [Jazz Jackrabbit tiles](../j/jazz-jackrabbit-tiles.md), [Jazz Jackrabbit fonts (.0fn)](../j/jazz-jackrabbit-fonts.md), [Jazz Jackrabbit planet picture](../j/jazz-jackrabbit-planet.md), [Jazz Jackrabbit cutscene (.0sc)](../j/jazz-jackrabbit-cutscene.md): other graphics of the game

## Technical specification

A **packed block** starts with its length (2 bytes, little-endian, not counting itself). Codes follow:

| Code | Meaning |
|---|---|
| 0 | one more byte follows, which is copied; then the block ends |
| 1 to 127 | copy that many bytes |
| 128 to 255 | repeat the next byte; the low 7 bits say how often |

A palette unpacks to 256 colours of 3 bytes, red, green and blue, with values from 0 to 63. A picture unpacks to a byte for each pixel, row by row from the top; its size isn't in the file.

**`MENU.000`** has these blocks in order:

1. Palette of the main menu
2. Main menu, 320x200
3. The same with all its lines lit, 320x200. The game copies the chosen line from here
4. Holiday Hare only: a palette and two pictures of 320x200, the same again for Christmas. OpenJazz shows them in December
5. Palette for the next picture
6. The four pictures for the difficulty, on one screen of 320x200
7. Palette for the episodes
8. A picture of 134x110 for each episode, up to the end of the file

**`PANEL.000`** is one block. It starts with the panel and the letters that belong to it: 320x55 pixels, 17,600 bytes. Six pictures of 64 pixels in width follow, one for each kind of ammunition. Their pixels are in the order of the VGA's planes: in each row first columns 0, 4, 8 and so on, then 1, 5, 9, then 2, 6, 10, then 3, 7, 11.

## Open questions and notes

- The sources differ on the ammunition pictures. The ModdingWiki gives 64x31 pixels, 1,984 bytes each. OpenJazz steps 2,048 bytes from one to the next and shows 26 rows.

## Sources

- [ModdingWiki: Jazz Jackrabbit Menu Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Menu_Format)
- [ModdingWiki: Jazz Jackrabbit Panel Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Panel_Format)
- [ModdingWiki: Jazz Jackrabbit RLE compression](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_RLE_compression)
- [`mainmenu.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/menu/mainmenu.cpp)
- [`gamemenu.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/menu/gamemenu.cpp)
- [`jj1levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/level/jj1levelload.cpp)
- [`file.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/io/file.cpp)
