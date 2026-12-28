---
id: elf-ai5-animation
name: "elf AI5WIN animation (S4, A)"
also_known_as: ["S4", "A8"]
kinds: ["animation"]
extensions: ["s4", "a"]
mime_types: []
platforms: ["Windows"]
developers: ["elf"]
first_released: "<=1998"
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

# elf AI5WIN animation (S4, A)

Small programs that make parts of a picture move, from Windows games of the Japanese maker elf with the engine AI5WIN. The file has no pixels of its own. It copies pieces of a picture that is loaded with it.

## How to recognise it

There is no signature. The three kinds can only be told apart by the game.

## Versions and variants

| Kind | Header | Drawing command |
|---|---|---|
| S4 | number of sequences (1 byte), a 2-byte place for each | 33 bytes, or 10 in one game; edges in steps of 8 pixels |
| A, 8 bits | number of commands (1 byte), ten 2-byte places | 17 bytes; there can also be palettes |
| A, 16 bits | number of commands (2 bytes), one hundred 4-byte places | 17 bytes |

## What opens it

| Program | What it does |
|---|---|
| [elf-tools](https://github.com/nunuhara/elf-tools) | takes the animations apart and shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libai5, `anim.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/anim.c): the reader behind elf-tools for all three kinds. A search of public code found no other reader, only copies.
- [libai5, `anim.h`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/include/ai5/anim.h): the names of the commands
- [ElfHub, list of games](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/docs/elf_engine_audit.md): the games of the engine with their years

## Samples

None recorded yet.

## Original software

- [Kawarazaki-ke no Ichizoku](https://archive.org/details/Kawarazaki-ke_no_Ichizoku_Japan), elf, 1997, the CD-ROM for Windows 95. Whether it holds files of this kind was not checked

## Related formats

- [Elf GP4 (GP4, ADA)](../e/elf-gp4.md): the `.ada` files for the PC-98 have the same commands as S4
- [elf AI5WIN GPX](../e/elf-gpx.md) and [elf AI5WIN picture with palette (GP8)](../e/elf-gp8.md): pictures from these games

## Technical specification

Numbers are little-endian. The places in the header point to sequences, which are small programs. The drawing commands lie between the header and the first sequence.

### Drawing commands

The first byte is the command: its upper half says what is done, its lower half which picture or screen is the source and which the target. The rest of the length that isn't named here isn't used by the reader.

**S4** has the commands described at [Elf GP4 (GP4, ADA)](../e/elf-gp4.md): copy, copy with a clear colour, swap, set a colour, put over a background, fill and set the palette.

**A, 8 bits:**

| Upper half | Command | What follows |
|---|---|---|
| 1 | copy | source x, y, width, height, target x, y |
| 2 | copy with a clear colour | the same |
| 3 | swap | the same |
| 4 | put a part over a background | the same; the target is also the place in the background |
| 5 | the same as 4 in one game, a copy with a clear colour in another | the same |
| 6 | fill | target x, y, width, height |

Each number has 2 bytes. In two games palettes of 256 colours (red, green, blue) stand among the commands. They aren't marked; the reader knows them by a first byte of 0 or 255. The number of commands in the header counts them too.

**A, 16 bits** has the commands 1 to 4 in the same form. One game has seven more, from 60 to 66 hex, with fixed sources and targets.

### Sequences

S4 and the 8-bit kind use the codes described at [Elf GP4 (GP4, ADA)](../e/elf-gp4.md), one byte each. The 16-bit kind uses the same codes with 2 bytes for the code and for its number. A sequence ends with FF, or FFFF in the 16-bit kind.

## Open questions and notes

- In many S4 files a place points into the sequence before it. libai5 treats such a sequence as empty.

## Sources

- [libai5, `anim.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/anim.c)
- [libai5, `anim.h`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/include/ai5/anim.h)
- [ElfHub, list of games](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/docs/elf_engine_audit.md)
