---
id: zelda-classic-zgp
name: "Zelda Classic graphics pack"
also_known_as: ["ZGP"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["zgp"]
mime_types: []
platforms: ["Windows"]
developers: ["Armageddon Games"]
first_released: "<=2003"
date_basis: "sourced limit: a forum thread of April 2003 speaks about the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "MIME type"]
---

# Zelda Classic graphics pack

A pack of graphics for Zelda Classic, a game engine with an editor for own quests in the style of the first Zelda game. It holds tiles, combinations of tiles, colours, items, weapons and doors. The editor, ZQuest, imports a pack into a quest.

## How to recognise it

The first four bytes are `GPAK`. The extension is `.zgp`. Some older packs were given out as `.qst`, which is a whole quest.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Zelda Classic](https://github.com/ArmageddonGames/ZeldaClassic/blob/988fb0732de4aba64dba917548c8ec8b1dde102c/src/zq_class.cpp) | the original program, with its source; ZQuest reads and writes the format |

## Documentation

- [Zelda Classic: `zq_class.cpp`](https://github.com/ArmageddonGames/ZeldaClassic/blob/988fb0732de4aba64dba917548c8ec8b1dde102c/src/zq_class.cpp): the functions `save_zgp` and `writetiles`
- [Zelda Classic: `zdefs.h`](https://github.com/ArmageddonGames/ZeldaClassic/blob/988fb0732de4aba64dba917548c8ec8b1dde102c/src/zdefs.h): the names of the sections
- [Forum thread of April 2003](https://armageddongames.net/archive/index.php/t-60333.html): how the packs were used

## Samples

None recorded yet.

## Original software

- [zeldaclassic.com](https://www.zeldaclassic.com/), the history of the program

## Related formats

None known.

## Technical specification

From the source. The file starts with `GPAK` and two 16-bit numbers for the version, both 1. The sections follow in this order:

| Name | What it holds |
|---|---|
| `TILE` | tiles |
| `CMBO` | combinations of tiles |
| `CSET` | colours |
| `ITEM` | items |
| `WPN ` | weapons |
| `ICON` | icons for the saved games |
| `MCLR` | other colours |
| `DOOR` | sets of doors |

A section has its name, two 16-bit versions, its length in 4 bytes and the data. The numbers have the low byte first. The data of `TILE` starts with the number of tiles in 2 bytes. Each tile has one byte for the kind and then its pixels.

## Open questions and notes

None recorded yet.

## Sources

- [Zelda Classic: `zq_class.cpp`](https://github.com/ArmageddonGames/ZeldaClassic/blob/988fb0732de4aba64dba917548c8ec8b1dde102c/src/zq_class.cpp)
- [Zelda Classic: `zdefs.h`](https://github.com/ArmageddonGames/ZeldaClassic/blob/988fb0732de4aba64dba917548c8ec8b1dde102c/src/zdefs.h)
- [Forum thread of April 2003](https://armageddongames.net/archive/index.php/t-60333.html)
