---
id: cruise-fnt
name: "Cruise for a Corpse font (FNT)"
also_known_as: ["Cinématique evo 2 font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS", "Amiga", "Atari ST"]
developers: ["Delphine Software International"]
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
needs: ["date"]
---

# Cruise for a Corpse font (FNT)

The font `system.fnt` of the adventure game Cruise for a Corpse by Delphine Software (1991). A letter is up to 16 pixels wide and has two colours: the letter and its edge.

## How to recognise it

The file starts with `FNT` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cruise/font.cpp) and [`font.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cruise/font.h)

## Samples

- [Cruise for a Corpse on CD](https://archive.org/details/cruise-for-a-corpse_kixx-xl): `CR256/ENGLISH/SYSTEM.FNT` of 15 October 1991; the folders `FRENCH`, `GERMAN`, `ITALIAN` and `SPANISH` have their own (not opened)
- [Cruise for a Corpse, Italian edition](https://archive.org/details/cruise-for-a-corpse-256-dos-italian): `SYSTEM.FNT`, with another length (not opened)

## Original software

- [Cruise for a Corpse](https://archive.org/details/cruise-for-a-corpse_kixx-xl), Delphine Software, the edition on CD of 1994, for DOS
- [Cruise for a Corpse, Italian edition](https://archive.org/details/cruise-for-a-corpse-256-dos-italian), with 256 colours, for DOS
- [Cruise for a Corpse, 1991](https://archive.org/details/msdos_Cruise_for_a_Corpse_1991), for DOS
- [Cruise for a Corpse for the Atari ST](https://archive.org/details/atarist-hd-gemdos-gemdrive-croispuc), 1991. Perhaps a changed copy: it was made ready to run from a hard disk

None of them was opened for this page.

## Related formats

- [Cinématique pictures (Future Wars, Operation Stealth)](../c/cinematique-graphics.md): the pictures of the earlier games by the same company

## Technical specification

Numbers have the **high** byte first, also on the PC. Places are counted from offset 4, the byte after the signature.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FNT`, 0 |
| 4 | 4 | size of the data, counted from here |
| 8 | 4 | place of the pixels |
| 12 | 2 | number of letters |
| 14 | 2 | space between letters, with sign |
| 16 | 2 | space between lines, with sign |
| 18 | 12 each | the letters |

A letter has: place of its picture (4 bytes, from the start of the pixels), an unknown number, its height, a second height, and its width (2 bytes each).

A picture has two layers, one after the other. Each has 2 bytes for every row, so 16 pixels, leftmost in the highest bit. In the first layer 1 means that the pixel is drawn. The second layer chooses between colour 1 (bit 0) and colour 2 (bit 1).

The letter is drawn (second height − height) pixels below the top, plus an amount that depends on the line. The program has a table that gives the number of the letter for each character.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cruise_for_a_Corpse>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cruise/font.cpp)
- [`font.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cruise/font.h)
