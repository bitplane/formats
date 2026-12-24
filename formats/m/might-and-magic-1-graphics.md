---
id: might-and-magic-1-graphics
name: "Might and Magic I pictures (DTA, SCREEN)"
also_known_as: ["Might and Magic Image Format"]
kinds: ["raster", "game graphics, sprite or bitmap font", "catalogue or container"]
extensions: ["dta"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["New World Computing"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the game"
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

# Might and Magic I pictures (DTA, SCREEN)

The CGA pictures of Might and Magic Book One. Ten full screens have files of their own, and the monsters and the walls of the dungeons are kept in two collections. Pixels have 2 bits and are stored in columns 4 pixels wide.

## How to recognise it

There are no marks. The files are `screen0` to `screen9`, without an ending, `monpix.dta` and `wallpix.dta`.

## Versions and variants

| File | Pictures |
|---|---|
| `screen0` to `screen9` | one of 320×200 |
| `monpix.dta` | monsters of 104×96 |
| `wallpix.dta` | in each entry 12 pieces of wall in fixed sizes |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows them in the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`screen_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/gfx/screen_decoder.cpp) for the pixels, [`dta.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/gfx/dta.cpp) for the collections, [`maps.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/maps/maps.cpp) for the walls, [`monsters.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/data/monsters.cpp) and [`title.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/views/title.cpp)
- ModdingWiki: [the files of the game](https://moddingwiki.shikadi.net/wiki/Might_and_Magic_Book_One:_The_Secret_of_the_Inner_Sanctum). The page on the pictures that it links to isn't written.

## Samples

None recorded yet.

## Original software

Might and Magic Book One: The Secret of the Inner Sanctum, for MS-DOS.

## Related formats

- [Might and Magic II pictures (.16, .4)](../m/might-and-magic-2-graphics.md) and [World of Xeen pictures (Might and Magic IV and V)](../x/xeen-graphics.md), from later games of the series

## Technical specification

All numbers are little-endian.

### Collection (`.dta`)

A 16-bit size of the list, then the list: a 32-bit place for each entry, counted from the end of the list. An entry starts with 2 bytes that are skipped. A `screen` file starts with 2 such bytes as well.

### Packing

The byte 7B hex starts a run: the next byte plus one is the length, and the byte after it is repeated. All other bytes stand for themselves.

### Pixels

4 pixels in a byte, the left one in the highest bits. The bytes go down the first column, which is 4 pixels wide, then down the next one to the right.

### Pieces of wall

They follow each other in one packed stream:

| Pieces | Sizes |
|---|---|
| 1 to 4 | 32×128, 40×96, 24×64, 16×32 |
| 5 to 8 | the same again |
| 9 to 12 | 176×96, 96×64, 48×32, 16×16 |

### Colours

The files have no palette. The program picks 4 of the 16 EGA colours: 0, 2, 4 and 15 for the first title pictures, 0, 3, 5 and 15 from `screen2` on, and a set of its own for each monster and each kind of wall. In the walls, colour 0 is black and colour 3 is white.

## Open questions and notes

- One search found no other description of the layout.

## Sources

- Date: <https://en.wikipedia.org/wiki/Might_and_Magic_Book_One:_The_Secret_of_the_Inner_Sanctum> (Apple II 1986, other computers 1987 and 1988)
- [`screen_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/gfx/screen_decoder.cpp)
- [`dta.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/gfx/dta.cpp)
- [`maps.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/maps/maps.cpp)
- [`monsters.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/data/monsters.cpp)
- [`title.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/mm1/views/title.cpp)
- [the files of the game](https://moddingwiki.shikadi.net/wiki/Might_and_Magic_Book_One:_The_Secret_of_the_Inner_Sanctum)
