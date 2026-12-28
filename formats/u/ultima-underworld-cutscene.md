---
id: ultima-underworld-cutscene
name: "Ultima Underworld cutscene"
also_known_as: []
kinds: ["animation"]
extensions: ["n00", "n01"]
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

# Ultima Underworld cutscene

The film scenes of the Ultima Underworld games. The pictures are ordinary DeluxePaint animations with other names. What plays when is said in a small file of commands, the one with the ending `.n00`.

## How to recognise it

The names are `csXXX.nYY`, in the folder `cuts`, with octal numbers. The `.n00` files have no signature. The others begin with `LPF `.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Underworld Adventures](https://github.com/vividos/UnderworldAdventures) | a new engine for the games, plays the scenes |
| [uw-engine](https://github.com/khedoros/uw-engine) | has a small program that lists the commands |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ultima Underworld formats](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt), chapters 3.7.1 and 3.7.2
- uw-engine, [`csparse.cpp`](https://github.com/khedoros/uw-engine/blob/3ddd6052ac7725104ed237f4034798fb4702fc11/csparse.cpp)

## Samples

The demo linked below has `CUTS/CS011.N00` and `CS011.N01`, `CS403.N00` to `CS403.N02`.

## Original software

- [Ultima Underworld: The Stygian Abyss, demo](https://archive.org/details/UltimaUnderworldTheStygianAbyssDemo): for DOS
- [Ultima Underworld: The Stygian Abyss](https://archive.org/details/003525-UltimaUnderworldTheStygianAbyss): the full first game
- [Ultima Underworld II: Labyrinth of Worlds](https://archive.org/details/msdos_Ultima_Underworld_2_-_Labyrinth_of_Worlds_1993): the second game

None of them was opened for this page.

## Related formats

- [DeluxePaint Animation ANM](../d/deluxepaint-animation-anm.md): the pictures

## Technical specification

A `.n00` file is a list of numbers of 2 bytes, low byte first. Each command has the frame at which it runs, its number, and a fixed count of values.

| Command | Values | Meaning |
|---|---|---|
| 0 | 2 | show a text: colour, number of the text |
| 1 | 0 | set something to 0 |
| 2 | 2 | nothing |
| 3 | 1 | wait |
| 4 | 2 | play up to a frame |
| 5 | 1 | not known. No value in the second game, by the document |
| 6 | 0 | end |
| 7 | 1 | repeat so many times |
| 8 | 2 | open another file: XXX and YY of its name |
| 9 | 1 | fade out, with a speed |
| 10 | 1 | fade in, with a speed |
| 11, 12 | 1 | not known |
| 13 | 3 | show a text and play a sound: colour, text, sound |
| 14 | 2 | wait, by the program: the first value in half seconds with sound, the second in seconds without |
| 15 | 0 | play a sound |

A text number of 0xFFFF means no text. The second game adds commands from 16 on, mostly not understood. Backgrounds of the second game are in `lbackXXX.byt`: 320 by 200 pixels of one byte, without a header.

## Open questions and notes

- The two sources don't agree on small things. For command 3 the document gives half seconds and the program seconds. For 9 and 10 the document says that a higher number is faster, the program that it is slower.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss>
- [Ultima Underworld formats](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt)
- [`csparse.cpp`](https://github.com/khedoros/uw-engine/blob/3ddd6052ac7725104ed237f4034798fb4702fc11/csparse.cpp)
- Date and maker: <https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss>
