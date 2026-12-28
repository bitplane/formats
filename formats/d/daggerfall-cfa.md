---
id: daggerfall-cfa
name: "CFA animation (The Elder Scrolls)"
also_known_as: ["Daggerfall CFA", "Arena CFA"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["cfa"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1994"
date_basis: "sourced limit: the year of The Elder Scrolls: Arena"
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

# CFA animation (The Elder Scrolls)

Animations from the first two games of The Elder Scrolls: Arena (1994) and Daggerfall (1996). All frames have the same size. The pixels are packed twice: first several of them into a byte, if there are few colours, then with run lengths.

## How to recognise it

There is no signature. The extension is `.cfa`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenTESArena](https://github.com/afritz1/OpenTESArena) | a new engine for Arena, reads all depths |
| [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity) | a new engine for Daggerfall, reads files with one byte a pixel |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenTESArena, [`CFAFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/CFAFile.cpp) and [`Compression.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/Compression.cpp)
- Daggerfall Unity, [`CfaFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/CfaFile.cs) and [`BaseImageFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/BaseImageFile.cs)

## Samples

- [Daggerfall](https://archive.org/details/1996_10_10_Daggerfall): `DAGGER/ARENA2/MOON00I0.CFA` and `MRED00I0.CFA` (not opened)

## Original software

- [Daggerfall](https://archive.org/details/1996_10_10_Daggerfall), Bethesda Softworks, the CD, with files of September 1996, for DOS
- [Daggerfall 1.0.165](https://archive.org/details/the-elder-scrolls-chapter-ii-daggerfall-us-1996-dos-1.0.165), the American CD, for DOS
- [Arena 1.06](https://archive.org/details/arena-106), 1994, the edition on disks, as the maker gave it away later, for DOS

None of them was opened for this page.

## Related formats

- [Daggerfall texture (TEXTURE.nnn)](../d/daggerfall-texture.md): the textures of Daggerfall

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in pixels |
| 2 | 2 | height |
| 4 | 2 | bytes in a row after the first packing |
| 6 | 2 | x offset |
| 8 | 2 | y offset |
| 10 | 1 | bits for a pixel, 1 to 8 |
| 11 | 1 | number of frames |
| 12 | 2 | size of the header, which is also the place of the pixels |
| 76 | | a colour number for each value of a pixel, if there are fewer than 8 bits |

**Run lengths.** All frames are packed as one stream. A byte from 0 to 127 means that this number + 1 plain bytes follow. A byte from 128 on means that the next byte is repeated, (byte − 127) times. This goes on until bytes in a row × height × frames are there.

**Bits.** Each row begins at a new byte and has the number of bytes given at offset 4. The pixels follow each other without gaps, highest bit first, also across the edge of a byte. The value of a pixel is looked up in the table at 76, which gives the number in the palette. With 8 bits the byte itself is that number.

The palette is not in the file. Daggerfall uses `ART_PAL.COL`.

## Open questions and notes

- Daggerfall Unity doesn't name the numbers at 6 and 8, and it has no code for fewer than 8 bits.
- The Elder Scrolls wiki (UESP) also describes the format (not checked: the site refuses automated readers).

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls:_Arena>
- [`CFAFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/CFAFile.cpp)
- [`Compression.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/Compression.cpp)
- [`CfaFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/CfaFile.cs)
- [`BaseImageFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/BaseImageFile.cs)
