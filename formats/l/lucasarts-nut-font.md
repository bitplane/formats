---
id: lucasarts-nut-font
name: "LucasArts NUT font"
also_known_as: ["SMUSH font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["nut"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["LucasArts"]
first_released: "<=1995"
date_basis: "sourced limit: the year of Full Throttle, which has such files"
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

# LucasArts NUT font

Fonts in adventure games by LucasArts, such as The Dig, Full Throttle and The Curse of Monkey Island. The file is built like one of the games' films: each letter is one frame.

## How to recognise it

`ANIM`, then 4 bytes, then `AHDR`. The films begin in the same way.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://github.com/scummvm/scummvm/blob/4f25fc2db5438bac84dd204c78c0b784c8419e56/engines/scumm/nut_renderer.cpp) (C++) | draws text with them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM: `nut_renderer.cpp`](https://github.com/scummvm/scummvm/blob/4f25fc2db5438bac84dd204c78c0b784c8419e56/engines/scumm/nut_renderer.cpp), [`codec1.cpp`](https://github.com/scummvm/scummvm/blob/4f25fc2db5438bac84dd204c78c0b784c8419e56/engines/scumm/smush/codec1.cpp) and [`bomp.cpp`](https://github.com/scummvm/scummvm/blob/4f25fc2db5438bac84dd204c78c0b784c8419e56/engines/scumm/bomp.cpp), source of a reader

## Samples

- [Full Throttle](https://archive.org/details/msdos_Full_Throttle_1995): the ZIP file has `BENCUT.NUT` and `BENSGOGG.NUT` in the folder `fullt/DATA`

## Original software

- [Full Throttle](https://archive.org/details/msdos_Full_Throttle_1995) (LucasArts, 1995, DOS)
- [The Dig 1.00](https://archive.org/details/the_dig_usa_pc) (1995, DOS)
- [The Curse of Monkey Island](https://archive.org/details/the-curse-of-monkey-island-disc-1) (1997, Windows): both discs
- [LucasArts demo disc for Chrysler and Plymouth](https://archive.org/details/chrysler-plymouth-lucasarts-demodisc-1) (1995): demos of Full Throttle, Rebel Assault II and The Dig

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the source of ScummVM. Names and lengths of the blocks have 4 bytes, the high one first. Other numbers have 2 bytes, the low one first. A block with an odd length is followed by one more byte.

**Header.** `ANIM` with the length of the rest. `AHDR` with its length and then, at offset 2 of its data, the number of characters.

**Character.** A block `FRME` with a block `FOBJ` in it. The data of `FOBJ`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | how it is packed: 1, 21 or 44 |
| 2 | 2 | x offset, signed |
| 4 | 2 | y offset, signed |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 4 | skipped |
| 14 | | rows from the top, one byte for each pixel after unpacking |

Every row begins with the length of its packed data.

**Kind 1.** Take a byte. Half of it, plus 1, is a count. If its lowest bit is 1, the next byte is repeated so many times; if not, so many bytes are copied. Colour 0 is empty.

**Kinds 21 and 44.** Pairs until the row is full: a number of empty pixels, then a number of pixels less 1 with their bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [archive.org](https://archive.org/details/msdos_Full_Throttle_1995) has the game Full Throttle of 1995, with `.NUT` files in its list
- [ScummVM: `nut_renderer.cpp`](https://github.com/scummvm/scummvm/blob/4f25fc2db5438bac84dd204c78c0b784c8419e56/engines/scumm/nut_renderer.cpp)
- [`codec1.cpp`](https://github.com/scummvm/scummvm/blob/4f25fc2db5438bac84dd204c78c0b784c8419e56/engines/scumm/smush/codec1.cpp)
- [`bomp.cpp`](https://github.com/scummvm/scummvm/blob/4f25fc2db5438bac84dd204c78c0b784c8419e56/engines/scumm/bomp.cpp)
