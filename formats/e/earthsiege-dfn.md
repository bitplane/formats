---
id: earthsiege-dfn
name: "Earthsiege DFN font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dfn"]
mime_types: []
platforms: ["DOS"]
developers: ["Dynamix"]
first_released: ""
date_basis: "no source"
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

# Earthsiege DFN font

Bitmap fonts of the first Earthsiege by Dynamix. Every letter has its own width, and each pixel is a colour number of one byte.

## How to recognise it

The file starts with the bytes (hexadecimal) 05 00 28 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [earthsiege-cpp](https://github.com/Lost-Engines/earthsiege-cpp) | reads the fonts for a new version of the game; 4 of its 238 commits are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [earthsiege-cpp, `artwork.cpp`](https://github.com/Lost-Engines/earthsiege-cpp/blob/01e22c5cd7e590ff3de255a61c4ebfba35a844c4/src/resources/artwork.cpp): code that reads the font
- [Earthsiege Exhumed, `FORMATS.md`](https://github.com/Lost-Engines/earthsiege-exhumed/blob/af4f279c3fc33f98870dadff5685656248b8c400/content/research/FORMATS.md): overview; it counts 30 fonts in the game

## Samples

None recorded yet.

## Original software

- [Earthsiege, demo](https://archive.org/details/esdemo-eng), Dynamix, December 1994, for DOS
- [Earthsiege](https://archive.org/details/earthsiege-1996-sierra-online-ms-dos-cd-rom), the CD-ROM in the edition of 1996, for DOS, with a demo of Earthsiege 2

The files stand inside the `.VOL` archives of the games.

## Related formats

- [Dynamix font](../d/dynamix-font.md): the fonts of Dynamix's other games
- [Earthsiege DBM, DBA and DCI bitmaps](../e/earthsiege-dbm.md): the pictures of the same games

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | hexadecimal 05 00 28 00 |
| 4 | 4 | not used by the reader; in the other files of this family it is the size of the rest |
| 8 | 4 | number of letters, at most 256 |
| 12 | 2 | code of the first letter |
| 14 | 2 | height of all letters |
| 16 | 10 | not used by the reader |
| 26 | 2 | base line, with a sign |
| 28 | 2 | not used by the reader |
| 30 | 4 | number of bytes of the pixels |
| 34 | | pixels |

After the pixels comes a 4-byte offset for each letter, counted from the start of the pixels, and then one byte for each letter with its width. The file ends there.

A letter is width × height bytes, not packed.

## Open questions and notes

- The reader and the overview come from the same people. No other reader was looked for beyond the open projects for the Earthsiege games.

## Sources

- Date: no source
- [earthsiege-cpp, `artwork.cpp`](https://github.com/Lost-Engines/earthsiege-cpp/blob/01e22c5cd7e590ff3de255a61c4ebfba35a844c4/src/resources/artwork.cpp)
- [Earthsiege Exhumed, `FORMATS.md`](https://github.com/Lost-Engines/earthsiege-exhumed/blob/af4f279c3fc33f98870dadff5685656248b8c400/content/research/FORMATS.md)
