---
id: prographx-toolbox-tiles
name: "ProGraphx Toolbox tiles"
also_known_as: ["Crystal Caves tileset", "Secret Agent tileset", "Dark Ages tileset", "Duke Nukem tileset"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["gfx", "mni", "da1", "da2", "da3", "dn1", "dn2", "dn3"]
mime_types: []
platforms: ["DOS"]
developers: ["Peder Jungck"]
first_released: "<=1991"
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

# ProGraphx Toolbox tiles

Small squares with 16 colours, used for the levels and figures of several DOS games. They share a library, the ProGraphx Toolbox by Peder Jungck, and with it this way to store pictures. Best known are four games published by Apogee: Dark Ages, the first Duke Nukem, Crystal Caves (all 1991) and Secret Agent (1992). Operation: Airlift and FBI Fred have it too.

## How to recognise it

There is no signature. The first three bytes are a count, a width in bytes and a height; count × width × height × 5, plus 3 and the filling, leads to the next set or the end of the file. In most files the first bytes are 32 02 10 (hex): 50 pictures of 16 × 16.

## Versions and variants

| Game | Files | Size of a set |
|---|---|---|
| Operation: Airlift | | filled up to a multiple of 128 bytes |
| Dark Ages | `FILE06` to `FILE12`, ending `.DA1`, `.DA2` or `.DA3` for the three episodes | 8,064 bytes, the last one 384; one set in each file |
| Duke Nukem | `ANIM*`, `BACK*`, `BORDER`, `FONT*`, `MAN*`, `NUMBERS`, `OBJECT*`, `SOLID*`, ending `.DN1`, `.DN2` or `.DN3` | filled up to a multiple of 128; one set in each file |
| Duke Nukem, `DROP*` | the same | not filled up. The three header bytes are 0; there are 130 pictures of 16 × 16 |
| Crystal Caves | `CC?.GFX` (23 sets of 16 × 16), `.MNI` (8 × 8) | not filled up |
| FBI Fred | | 8,064 bytes, the last one 3,712 |
| Secret Agent | `SAM?01.GFX` (16 sets of 16 × 16) | 8,064 bytes, scrambled |
| Secret Agent | `SAM?02.GFX` (3 sets of 8 × 8) | 2,048 bytes, scrambled |

## What opens it

| Program | What it does |
|---|---|
| [libgamegraphics](https://github.com/Malvineous/libgamegraphics) (used by Camoto) | reads and writes the files of Crystal Caves, Secret Agent (after unscrambling) and Dark Ages |

The ModdingWiki also names the editors CCmod (Crystal Caves), Sammod (Secret Agent) and Wombat (Dark Ages).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [ProGraphx Toolbox tileset format](https://moddingwiki.shikadi.net/wiki/ProGraphx_Toolbox_tileset_format) and [Secret Agent encryption](https://moddingwiki.shikadi.net/wiki/Secret_Agent_encryption)
- Source: libgamegraphics' [`tls-ccaves-sub.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-ccaves-sub.cpp) (one set), [`tls-ccaves-main.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-ccaves-main.cpp) (many sets) and [`tls-sagent.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-sagent.cpp)

## Samples

None recorded yet.

## Original software

RGB Classic Games has pages about [Dark Ages](https://www.classicdosgames.com/game/Dark_Ages.html) (now freeware), [Crystal Caves](https://www.classicdosgames.com/game/Crystal_Caves.html) and [Secret Agent](https://www.classicdosgames.com/game/Secret_Agent.html).

## Related formats

- [Apogee EGA tiles (Cosmo, Major Stryker, Duke Nukem II)](../a/apogee-ega-tiles.md): the format of later games by Apogee, without the three header bytes

## Technical specification

Sets follow each other. A set is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of pictures |
| 1 | 1 | width in bytes: the width in pixels divided by 8 |
| 2 | 1 | height |
| 3 | count × width × height × 5 | the pictures |
| | | filling, as in the table above |

A picture is stored row by row. Each 8 pixels take 5 bytes: mask, blue, green, red, bright. The top bit is the leftmost pixel. A set bit in the mask means that the pixel is drawn. The colours are the standard ones of EGA.

The Apogee games don't read the three header bytes: the sizes are fixed in the programs. Changing them has no effect in the game.

**Secret Agent.** To unscramble a byte, turn the order of its 8 bits round, then combine it by exclusive or with the next byte of the key. The key is the text `Copyright 1991 Peder Jungck` with a zero byte at the end, 28 bytes, used again and again. It starts anew with each set, that is every 8,064 or 2,048 bytes.

## Open questions and notes

- The mask is the opposite of the one in [Apogee EGA tiles (Cosmo, Major Stryker, Duke Nukem II)](../a/apogee-ega-tiles.md), where a set bit is clear.
- The two pages of the ModdingWiki differ about the `.MNI` files of Crystal Caves: the page about the format says the game's files are not filled up, the page about the game says one set of 50 pictures is followed by junk.

## Sources

- Dates: <https://en.wikipedia.org/wiki/List_of_3D_Realms_games>
- ModdingWiki: [Crystal Caves](https://moddingwiki.shikadi.net/wiki/Crystal_Caves) (names of the files) and [Dark Ages](https://moddingwiki.shikadi.net/wiki/Dark_Ages) (editors)
- [ProGraphx Toolbox tileset format](https://moddingwiki.shikadi.net/wiki/ProGraphx_Toolbox_tileset_format)
- [Secret Agent encryption](https://moddingwiki.shikadi.net/wiki/Secret_Agent_encryption)
- [`tls-ccaves-sub.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-ccaves-sub.cpp)
- [`tls-ccaves-main.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-ccaves-main.cpp)
- [`tls-sagent.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-sagent.cpp)
