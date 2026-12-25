---
id: nuvie
name: "Nuvie"
also_known_as: ["NUVIE"]
kinds: ["animation", "video"]
extensions: ["reu"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Crest"]
first_released: "2010"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Nuvie

A video for the Commodore 64 with 320 × 200 pixels and all 16 colours, with music if wanted. It needs a memory expansion of 16 MiB (REU), which exists only in newer hardware and in emulators. The file is a copy of that whole memory. The pictures are [NUFLI pictures](../c/c64-nufli-editor.md) in another order, and a list says when each is shown.

The format is by Crossbow of the group Crest, like NUFLI. It was first used in the demo BluREU, shown at Breakpoint 2010.

## How to recognise it

The file has 16,777,216 bytes. These 16 bytes stand at 240 (`0xF0`): `0E 15 16 09 05 30 30 31 16 31 2E 30 20 20 20 20`, which is `nuvie001v1.0` in the computer's screen codes. The player refuses files without them.

The extension `.reu` is that of any copy of such a memory expansion, so it says nothing about the content.

## Versions and variants

The mark says version 1.0. No other was found.

## What opens it

| Program | What it does |
|---|---|
| Nuvieplayer | shows them on a C64 with 16 MiB of expansion memory, or in the emulator VICE |
| NUVIEmaker 0.1e | makes them on the C64 |
| pynuvie | a Python library that reads and writes them. More than half of the commits in its repository are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64-Wiki: Nuvie](https://www.c64-wiki.de/wiki/Nuvie) (in German): history, layout of the file, all settings
- [pynuvie: the NUVIE file format](https://github.com/anarkiwi/pynuvie/blob/8b8dd7e8b7a528a9587677e4bafd5597111a080a/docs/FORMAT.md): the same, with the play list and how a NUFLI picture gets into the file. Its author took the player and the maker apart. Parts of it were written with Claude

## Samples

The C64-Wiki page lists files and where they are, among them the demos BluREU and BluREU 3D by Crest.

## Original software

- NUVIEmaker 0.1e, on CSDb
- Nuvieplayer; it also comes with the demo BluREU

## Related formats

- [C64 NUFLI](../c/c64-nufli-editor.md): the still picture

## Technical specification

The memory has 256 banks of 65,536 bytes. Each bank holds three pictures and 16 bytes for other things:

| Offset in the bank | Size | Content |
| --- | --- | --- |
| `0x0000` | 80 | first picture, part 1 |
| `0x0050` | 80 | second picture, part 1 |
| `0x00A0` | 80 | third picture, part 1 |
| `0x00F0` | 16 | extra bytes, see below |
| `0x0100` | 21,760 | first picture, part 2 |
| `0x5600` | 21,760 | second picture, part 2 |
| `0xAB00` | 21,760 | third picture, part 2 |

Picture *n* is in bank *n* div 3, place *n* mod 3. Without music there is room for 768 pictures.

### Extra bytes

| Bank | Content of its 16 extra bytes |
| --- | --- |
| 0 | the mark |
| 1 | settings |
| 2–15 | program code in some demos, otherwise zero |
| 16–142 | play list, 16 bytes in each bank |
| 143 | `00 11 22` … `FF`, meaning not known, by the wiki; pynuvie counts this bank as the end of the play list |
| 144–206 | text shown before the video |

### Settings (bank 1)

| Offset in the bank | Size | Content |
| --- | --- | --- |
| `F0` | 1 | music: 0 none, `E8` plays on, `F8` starts again with the video |
| `F1` | 3 | where the music starts, low byte first; NUVIEmaker writes `FFFFDC` |
| `F4` | 3 | where the music ends, low byte first |
| `F7` | 1 | `FF` if banks 2–15 hold program code, otherwise 0 |
| `F8` | 1 | border left and right: high half 0–7 the border of each picture, 8–15 the colour in the low half |
| `F9` | 1 | border at the top and bottom, in the same way |
| `FA` | 1 | text before the video: high half 15 shows it, 0 doesn't; low half its colour |
| `FB` | 1 | text: high half colour of the border, low half of the background |
| `FC` | 2 | how many fiftieths of a second the text stays; 0 is until the space bar is pressed |
| `FE` | 1 | letters of the text: `A7` small, `A5` large |
| `FF` | 1 | not used |

For the two bytes at `FC` the sources disagree. The wiki reads the bytes `02 00` as 512, high byte first. pynuvie has the low byte first.

### Play list

Each command has two bytes. The table is from pynuvie; *y* is the low half of the first byte and *x* the second byte.

| First byte | Meaning |
| --- | --- |
| `0y` | show picture *y* × 100 + *x*, both read as decimal numbers |
| `10` | start of a loop, repeated *x* times |
| `20`, `30` | end of the loop; `20` goes back to the first picture, `30` goes on from the last |
| `80`–`8F` | play *x* pictures backward; `8F` is each picture, `8E` every second, and so on |
| `90` | keep the picture for *x* pictures' time |
| `91`–`9F` | play *x* pictures forward; `91` is each picture, `92` every second, and so on |
| `By` | speed: a picture lasts *y* + 1 frames; 3 is normal, 12.5 pictures in a second |
| `Cy`, `Dy` | empty screen in colour *y* for *x* frames, without or with the border |
| `Ey`, `Fy` | end: go on at place *y* × 256 + *x* of the list; `Fy` keeps in step with the music |

### Music

The music isn't a program but a record of the sound chip: 25 bytes for its 25 registers, every fiftieth of a second. The blocks are stored from the end of the memory backwards. By the wiki, the first block fills `0xFFFFDC` to `0xFFFFF4`, and each following one lies 25 bytes lower. Music takes the place of pictures: about 17.5 seconds of it cost one.

### Pictures

The 21,840 bytes of a picture are most of those of a NUFLI picture, in an order that the player can copy quickly. NUVIEmaker leaves out what doesn't fit. pynuvie has the order as a table of copy steps, taken from NUVIEmaker. It isn't repeated here.

## Open questions and notes

- What the 16 bytes of bank 143 are for isn't known.

## Sources

- [C64-Wiki: Nuvie](https://www.c64-wiki.de/wiki/Nuvie)
- [pynuvie: the NUVIE file format](https://github.com/anarkiwi/pynuvie/blob/8b8dd7e8b7a528a9587677e4bafd5597111a080a/docs/FORMAT.md)
