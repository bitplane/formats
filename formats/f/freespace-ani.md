---
id: freespace-ani
name: "FreeSpace ANI animation"
also_known_as: ["ANI"]
kinds: ["animation"]
extensions: ["ani"]
mime_types: []
platforms: ["Windows"]
developers: ["Volition"]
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
needs: ["date", "samples"]
---

# FreeSpace ANI animation

The animation format of the games Descent: FreeSpace and FreeSpace 2. Among other things it has the displays in the cockpit.

## How to recognise it

There is no signature. In newer files the first 2 bytes are 0. The Windows animated cursor has the same ending, but starts with `RIFF`.

## Versions and variants

| Form | Start of the file |
|---|---|
| old | the width |
| new, version below 2 | 0, version, frames in a second, width |
| new, version 2 and later | 0, version, frames in a second, transparent colour, width |

## What opens it

| Program | What it does |
|---|---|
| [FreeSpace 2 Open](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/anim/animplay.cpp) | the game itself, kept up by its players. It plays the animations |
| [AnimStudio](https://github.com/MjnMixael/AnimStudio/blob/74070ae88fae23dd33d19771628c401ad1b98025/AnimStudio/Formats/Import/AniImporter.cpp) | converts between this format and picture sequences |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FreeSpace 2 Open: [`animplay.cpp`](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/anim/animplay.cpp) for the header, [`packunpack.cpp`](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/anim/packunpack.cpp) and [`packunpack.h`](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/anim/packunpack.h) for the packing. This is the source code of the game that Volition gave away
- [AnimStudio, `AniImporter.cpp`](https://github.com/MjnMixael/AnimStudio/blob/74070ae88fae23dd33d19771628c401ad1b98025/AnimStudio/Formats/Import/AniImporter.cpp): a second reader. Its comments have leftovers of an AI chat program, so it is weak evidence

## Samples

None recorded yet.

## Original software

- [Descent: FreeSpace, demo](https://archive.org/details/DescentFreespaceTheGreatWar_1020): 1998, `fsdemo10.zip` (26,736,397 bytes)
- [FreeSpace 2, demo](https://archive.org/details/Freespace2_1020): 1999, `fs2demo10.zip` (61,847,011 bytes)
- [Descent: FreeSpace](https://archive.org/details/descent-freespace-the-great-war-1998-volition-interplay-2-cd-set): 1998, images of the two discs
- [FreeSpace 2, USA](https://archive.org/details/Nova_FreeSpace2USA): the full game

The files are not visible in the file lists.

## Related formats

[FreeSpace model](../f/freespace-pof.md) is the model format of the same games.

[Windows Animated Cursor](../w/windows-animated-cursor.md) shares only the ending.

## Technical specification

Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 2 | 0 in the new form. Any other value is the width of the old form, and the next three fields are missing |
| 2 | version |
| 2 | frames in a second. 30 in the old form |
| 3 | from version 2 on: red, green and blue of the transparent colour. Before that it is 0, 255, 0 |
| 2 | width |
| 2 | height |
| 2 | number of frames |
| 1 | packer code, the byte that starts a run |
| 768 | 256 colours: red, green, blue |
| 2 | number of key frames |
| 6 each | for each key frame: its number (2 bytes) and its offset from the start of the frame data (4 bytes) |
| 4 | length of the frame data |
| | frame data |

**A frame** starts with a byte for the method, then the packed pixels, one palette number each, for the whole picture.

| Method | Kind of frame | Packing |
|---|---|---|
| 0 | difference | with the packer code |
| 1 | key frame | with the packer code |
| 2 | difference | with the top bit |
| 3 | key frame | with the top bit |

**With the packer code.** A byte that isn't the packer code is a pixel. After the packer code there is a count. If it is 0 or 1, the pixel has the value of the packer code itself, and there are count + 1 of them. If it is 2 or more, one more byte follows, and it is repeated count + 1 times.

**With the top bit.** A byte below 0x80 is a pixel. For other bytes the low 7 bits are a count, and the next byte is the pixel to repeat.

**Differences.** In a difference frame the value 254 means that the pixel stays as it was in the frame before.

## Open questions and notes

- FreeSpace 2 Open always uses 0xEE as the packer code and doesn't look at the one in the header. AnimStudio uses the one in the header.
- AnimStudio counts the numbers of the key frames from 1.
- AnimStudio doesn't look at the method byte, so it can read only the methods 0 and 1.

## Sources

- Date: [Wikipedia, Descent: FreeSpace – The Great War](https://en.wikipedia.org/wiki/Descent:_FreeSpace_%E2%80%93_The_Great_War): the game came out in 1998. The format is at least as old
- [`animplay.cpp`](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/anim/animplay.cpp)
- [`packunpack.cpp`](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/anim/packunpack.cpp)
- [`packunpack.h`](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/anim/packunpack.h)
- [AnimStudio, `AniImporter.cpp`](https://github.com/MjnMixael/AnimStudio/blob/74070ae88fae23dd33d19771628c401ad1b98025/AnimStudio/Formats/Import/AniImporter.cpp)
