---
id: metroid-prime-font
name: "Metroid Prime font (FONT)"
also_known_as: ["Retro Studios FONT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["font"]
mime_types: []
platforms: ["GameCube", "Wii"]
developers: ["Retro Studios"]
first_released: "2002"
date_basis: "sourced: the year of Metroid Prime, [Wikipedia](https://en.wikipedia.org/wiki/Metroid_Prime)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Metroid Prime font (FONT)

The fonts of the Metroid Prime games and Donkey Kong Country Returns. The file says where each letter is in a texture. The texture is a file of its own, and up to four letters may share the same spot in it.

## How to recognise it

The file begins with `FONT` and a version: 1, 2, 4 or 5, in 4 bytes with the high byte first.

## Versions and variants

| Version | Game |
|---|---|
| 1 | demonstration disc of Metroid Prime |
| 2 | Metroid Prime, American version |
| 4 | Metroid Prime, European version; Metroid Prime 2 |
| 5 | Metroid Prime 3; Donkey Kong Country Returns |

## What opens it

| Program | What it does |
|---|---|
| [Prime World Editor](https://github.com/AxioDL/PrimeWorldEditor) (C++) | shows the fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Retro Modding Wiki, [FONT (File Format)](https://wiki.axiodl.com/w/FONT_(File_Format))
- Prime World Editor, [`CFontLoader.cpp`](https://github.com/AxioDL/PrimeWorldEditor/blob/21de0cb0ced682391164ebcf44f7aeb185b24edc/src/Core/Resource/Factory/CFontLoader.cpp) and [`CFont.cpp`](https://github.com/AxioDL/PrimeWorldEditor/blob/21de0cb0ced682391164ebcf44f7aeb185b24edc/src/Core/Resource/CFont.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TXTR (Donkey Kong Country: Tropical Freeze)](../d/dkc-tropical-freeze-txtr.md): textures of a later game by the same maker

## Technical specification

Numbers have the high byte first. Lengths are in points.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FONT` |
| 4 | 4 | version |
| 8 | 4 | not known; Prime World Editor adds it to the distance between lines |
| 12 | 4 | height of a line |
| 16 | 4 | vertical offset |
| 20 | 4 | margin between lines |
| 24 | 2 | two switches, not known |
| 26 | 4 | not known |
| 30 | 4 | size of the font |
| 34 | | name, ended by a zero byte |
| | 4 or 8 | number of the texture file; 8 bytes from version 5 |
| | 4 | layers of the texture, see below |
| | 4 | number of letters |

Version 1 has 4 bytes less in front of the size.

**A letter:**

| Size, versions 1 and 2 | Size, versions 4 and 5 | Meaning |
|---|---|---|
| 2 | 2 | code in UTF-16 |
| 16 | 16 | left, top, right and bottom edge in the texture, four floats from 0 to 1 |
| – | 1 | layer |
| 4 | 1 | space on the left |
| 4 | 1 | step to the next letter |
| 4 | 1 | space on the right |
| 4 | 1 | width |
| 4 | 1 | height |
| 4 | 1 | vertical offset |
| 4 | 2 | first pair in the table below |

**Pairs.** After the letters there is a number (4 bytes) and a table with 8 bytes for each pair: first letter (2), second letter (2), change of the distance (4). The table is sorted by the first letter.

**Layers.** The texture has colours by number, 16 of them. Each bit of the number is a picture of its own, the highest bit being layer 0. The game loads the texture once for each layer, with other colours.

| Value | Meaning | Versions |
|---|---|---|
| 0 | one layer of letters | all |
| 1 | letters on layer 0, their outlines on 1 | all |
| 2 | four layers of letters | 4, 5 |
| 3 | letters on layers 0 and 2, outlines on 1 and 3 | 4, 5 |
| 4 | two layers of letters; 0 and 1 are the same, and 2 and 3 too | 4, 5 |
| 8 | letters on layers 2 and 3, outlines on 0 and 1 | 5 |

Donkey Kong Country Returns has textures with 256 colours but uses only four layers.

## Open questions and notes

- For version 1 the wiki contradicts itself: its text says the field at 24 is missing, a remark in its table says the one at 16. Prime World Editor leaves out 4 bytes after the margin, which agrees with the text.
- For the value 8 Prime World Editor always takes layer 3 for the letters and 1 for the outlines.
- The meaning of the pictures in the texture was found by users. The wiki asks for somebody to check it against the game's code.

## Sources

- [Retro Modding Wiki, FONT](https://wiki.axiodl.com/w/FONT_(File_Format))
- [Prime World Editor, `CFontLoader.cpp`](https://github.com/AxioDL/PrimeWorldEditor/blob/21de0cb0ced682391164ebcf44f7aeb185b24edc/src/Core/Resource/Factory/CFontLoader.cpp)
- [Prime World Editor, `CFont.cpp`](https://github.com/AxioDL/PrimeWorldEditor/blob/21de0cb0ced682391164ebcf44f7aeb185b24edc/src/Core/Resource/CFont.cpp)
