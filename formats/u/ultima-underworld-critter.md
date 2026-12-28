---
id: ultima-underworld-critter
name: "Ultima Underworld creature animation"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Blue Sky Productions"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Ultima Underworld creature animation

The people and monsters of the Ultima Underworld games. A creature has a set of frames for each action and each direction of view. The frames have 32 colours and are packed. The two games keep the lists in different ways.

## How to recognise it

There is no signature. The files are in the folder `crit`: `crXXpage.nYY` in the first game, `crXX.YY` in the second. XX and YY are octal numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Underworld Adventures](https://github.com/vividos/UnderworldAdventures) | a new engine for the games, loads the creatures of both |
| [UWXtract](https://github.com/Draxinusom/UWXtract) | takes the pictures out of both games; writes the frames as TGA |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ultima Underworld formats](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt), chapters 3.2.2, 3.6.1 and 3.6.2
- Underworld Adventures, [`CrittersLoader.cpp`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/source/import/CrittersLoader.cpp) and [`ImageLoader.cpp`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/source/import/ImageLoader.cpp): the reader
- UWXtract, [`CRITXtract.cpp`](https://github.com/Draxinusom/UWXtract/blob/603d0e921fcc5d8eda175706b2b27e3f6b84b96f/UWXtract/CRITXtract.cpp)

## Samples

The demo linked below has `CRIT/CR00PAGE.N00` and further pages, and the list `CRIT/DASSOC.ANM`.

## Original software

- [Ultima Underworld: The Stygian Abyss, demo](https://archive.org/details/UltimaUnderworldTheStygianAbyssDemo): for DOS
- [Ultima Underworld: The Stygian Abyss](https://archive.org/details/003525-UltimaUnderworldTheStygianAbyss): the full first game
- [Ultima Underworld II: Labyrinth of Worlds](https://archive.org/details/msdos_Ultima_Underworld_2_-_Labyrinth_of_Worlds_1993): the second game

None of them was opened for this page.

## Related formats

- [Ultima Underworld texture file](../u/ultima-underworld-tr.md): the textures of the same games

## Technical specification

Numbers have the low byte first.

**First game.** A creature can have several files. Each has:

1. number of the first slot, and number of slots (1 byte each), then the segment for each slot (1 byte, 0xFF for none). A slot is an action, such as dying, or standing seen from one of 8 sides
2. number of segments (1 byte), then 8 frame numbers for each (1 byte, 0xFF for none)
3. number of palettes (1 byte), then 32 bytes for each. They lead to the first palette of the game
4. number of frames (1 byte), a byte that is always 6, then the place of each frame from the start of the file (2 bytes)

`assoc.anm` has 32 names of 8 bytes, and then 2 bytes for each of 64 kinds of creature: the animation and the palette.

The segments and frames of each file are counted from 0. A reader adds the numbers of the files before it.

**Second game.** Each file has 4 palettes of 32 bytes, then from 0x80 to 0x27F a table with the places of the frames (2 bytes each, from the start of the file), and the frames from 0x280 on. The table has one slot for each frame of the creature, whichever file it is in: the first slot used in a file comes right after the last one used in the file before it. So frame n always has its place at 0x80 + 2 × n. Three more files hold the lists:

- `cr.an`: 512 bytes for each of 32 creatures, with 8 actions of 8 directions. Each has 7 frame numbers and a byte with how many of them count
- `as.an`: creature file and palette for each of 64 kinds, 1 byte each; 0xFF if unused
- `pg.mp`: 8 bytes for each creature, with the number of the last frame in each of its files, counted from the first file on; 0xFF if there is no such file

**Frame** in both games: width, height, x and y of the fixed point, method (1 byte each), length of the packed data in words (2 bytes), then the data.

**Packing.** The data is read as words of 5 bits (method 6) or 4 bits (method 8), highest bit first. Repeats and copies take turns, and a repeat comes first. Each begins with a count:

- one word, if it isn't 0
- if it is 0, two more words: the first × 16 + the second
- if that is 0 as well, three more words in the same way

The factor is 16 for words of 5 bits too. A copy is followed by as many words as they are. A repeat is followed by the word to repeat, with two exceptions: with a count of 1 nothing is repeated and a copy follows, and with a count of 2 another count says how many repeats come one after the other before the next copy. At the end each word is looked up in the palette.

The same packing with 4 bits is used in the `.gr` picture files of these games.

## Open questions and notes

- The document and the first reader are by the same project, and UWXtract says that it grew out of that project's code. A reader made on its own was searched for on GitHub; the others found are partly written by an AI and weren't used.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss>
- [Ultima Underworld formats](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt)
- [`CrittersLoader.cpp`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/source/import/CrittersLoader.cpp)
- [`ImageLoader.cpp`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/source/import/ImageLoader.cpp)
- [`CRITXtract.cpp`](https://github.com/Draxinusom/UWXtract/blob/603d0e921fcc5d8eda175706b2b27e3f6b84b96f/UWXtract/CRITXtract.cpp)
- Date and maker: <https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss>
