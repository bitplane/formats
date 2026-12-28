---
id: elder-scrolls-cif
name: "CIF pictures (The Elder Scrolls)"
also_known_as: ["Arena CIF", "Daggerfall CIF"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["cif"]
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
needs: ["date", "documentation"]
---

# CIF pictures (The Elder Scrolls)

Groups of pictures with 256 colours from Arena (1994) and Daggerfall (1996), the first two games of The Elder Scrolls. Most files are [IMG pictures](../e/elder-scrolls-img.md) one after the other. The weapons of Daggerfall have their own kind of record, with many frames in it.

## How to recognise it

There is no signature. A file with headers can be walked: each picture has 12 bytes and then as many bytes as its last header number says, and this ends exactly at the end of the file.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| list of pictures | IMG headers and data in turn, both games | [OpenTESArena](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/CIFFile.cpp), [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/CifRciFile.cs) |
| weapons of Daggerfall | one IMG picture, then animation records | Daggerfall Unity, [DFUtils](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dfcif.cpp) |
| no header | pictures of equal size without headers; the size depends on the file name | OpenTESArena, Daggerfall Unity |

## What opens it

| Program | What it does |
|---|---|
| [OpenTESArena](https://github.com/afritz1/OpenTESArena) | a new engine for Arena; plain pictures and the packings 2, 4 and 8 |
| [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity) | a new engine for Daggerfall; plain pictures, run lengths and weapons |
| [DFUtils](https://github.com/uesp/dfutils) | older tools for Daggerfall; the same kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenTESArena, [`CIFFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/CIFFile.cpp): the files of Arena
- Daggerfall Unity, [`CifRciFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/CifRciFile.cs): the files of Daggerfall with all fields of the weapon records
- DFUtils, [`dfcif.cpp`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dfcif.cpp): a second reader for Daggerfall

## Samples

- [Demo of Daggerfall](https://archive.org/details/TheElderScrollsDaggerfall_1020): `ARENA2/FACE00I0.CIF` to `FACE07I0.CIF`, `EIRE01C6.CIF` and `ERST01C6.CIF`

## Original software

- [The Elder Scrolls: Arena, demo](https://archive.org/details/TheElderScrollsArena_1020), Bethesda Softworks, 1994, for DOS
- [The Elder Scrolls: Arena 1.06](https://archive.org/details/arena-106), the floppy version that the maker gives away, for DOS
- [The Elder Scrolls: Arena](https://archive.org/details/TheElderScrollsChapterOneArenaUSA), the CD-ROM
- [The Elder Scrolls II: Daggerfall, demo](https://archive.org/details/TheElderScrollsDaggerfall_1020), 1996, for DOS
- [The Elder Scrolls II: Daggerfall](https://archive.org/details/daggerfall_202001), 1996, for DOS

## Related formats

- [IMG picture (The Elder Scrolls)](../e/elder-scrolls-img.md): the single picture, with the header and the packings
- [RCI pictures (The Elder Scrolls)](../e/elder-scrolls-rci.md): pictures without headers
- [CFA animation (The Elder Scrolls)](../d/daggerfall-cfa.md): another kind of animation in the same games

## Technical specification

Numbers have two bytes, low byte first.

**List of pictures.** Each has the 12-byte header of an [IMG picture](../e/elder-scrolls-img.md), then its data. The next header follows directly. The number of pictures isn't stored. OpenTESArena takes the packing of the first picture for all.

**Weapons of Daggerfall.** The first picture is a normal one that shows the weapon at rest. The bow's file doesn't have it. Animation records follow up to the end of the file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width of the frames |
| 2 | 2 | height |
| 4 | 2 | width of the last frame |
| 6 | 2 | x offset |
| 8 | 2 | y offset of the last frame |
| 10 | 2 | size of the data |
| 12 | 62 | 31 offsets of frames; 0 = not used |
| 74 | 2 | size of the whole record |
| 76 | | the frames |

An offset counts from the start of its record. So does the size at 74, which leads to the next record. Every frame is packed with run lengths by itself: a byte from 0 to 127 means that this number + 1 plain bytes follow, a byte from 128 on means that the next byte is repeated (byte − 127) times. This ends when width × height bytes are there. Rows go from the top, the leftmost pixel first.

**Without a header.** In Arena six files hold nine pictures each, of 8 × 8, 3 × 3 or 20 × 20 pixels. In Daggerfall, `FACES.CIF` has 61 pictures of 64 × 64.

There is no palette in the file. Daggerfall Unity uses `ART_PAL.COL`.

## Open questions and notes

- The names of the fields at 4 to 10 come from Daggerfall Unity. DFUtils takes the four numbers after width and height as x offset, y offset, an unknown number and the size.
- Neither reader of Daggerfall uses the width of the last frame; all frames are given the same size.
- The Elder Scrolls wiki (UESP) also describes the format (not checked: the site refuses automated readers).

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls:_Arena>
- [`CIFFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/CIFFile.cpp)
- [`CifRciFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/CifRciFile.cs)
- [`dfcif.cpp`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dfcif.cpp)
