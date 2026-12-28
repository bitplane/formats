---
id: arena-dfa
name: "DFA animation (The Elder Scrolls: Arena)"
also_known_as: ["Arena DFA"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["dfa"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "specification"]
---

# DFA animation (The Elder Scrolls: Arena)

Short animations in the game The Elder Scrolls: Arena. The first frame is a whole picture with 256 colours. The other frames only say which pixels change.

## How to recognise it

There is no signature. The numbers at 0, 6 and 8 are the number of frames, the width and the height.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenTESArena](https://github.com/afritz1/OpenTESArena) (C++, open source) | a new engine for Arena; reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenTESArena, [`DFAFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/DFAFile.cpp): the layout; [`Compression.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/Compression.cpp): the run lengths, taken from the older project WinArena

No second description was searched for beyond the UESP wiki, which refuses automatic readers.

## Samples

None recorded yet.

## Original software

- [Arena 1.06](https://archive.org/details/arena-106), the version on floppy disks
- [Arena](https://archive.org/details/Arena_201601), a disc image, `Arena.iso`
- [Arena](https://archive.org/details/TheElderScrollsArena_1020), with a demo, `arenadmo.zip`. The item says that Bethesda has made the game free

None of them was opened for this page.

## Related formats

- [IMG picture (The Elder Scrolls)](../e/elder-scrolls-img.md) and [CIF pictures (The Elder Scrolls)](../e/elder-scrolls-cif.md): the pictures of the game
- [DreamForge film (DFA)](../d/dreamforge-dfa.md): another format with this ending

## Technical specification

Numbers have two bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of frames |
| 2 | 4 | two numbers, not known |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 2 | size of the packed first frame |
| 12 | | first frame |

**First frame.** One byte per pixel, row by row, in run lengths. A byte from 0 to 127 means that this number + 1 plain bytes follow. A byte from 128 on means that the next byte is repeated, (byte − 127) times.

**Each other frame:**

| Size | Meaning |
|---|---|
| 2 | size of the frame's data; the engine reads it but doesn't use it |
| 2 | number of pieces |
| | the pieces: place in the picture (2), number of pixels (2), the pixels |

The place counts pixels from the top left, row by row. Every frame is a change to the **first** frame, not to the one before it.

There is no palette in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls:_Arena>
- [`DFAFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/DFAFile.cpp)
- [`Compression.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/Compression.cpp)
