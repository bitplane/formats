---
id: earthsiege-dbm
name: "Earthsiege DBM, DBA and DCI bitmaps"
also_known_as: ["Dynamix DBM", "3Space 2.0 bitmap"]
kinds: ["raster", "game graphics, sprite or bitmap font", "icon or cursor"]
extensions: ["dbm", "dba", "db0", "db1", "db2", "dci"]
mime_types: []
platforms: ["DOS", "Windows"]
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

# Earthsiege DBM, DBA and DCI bitmaps

Bitmaps of the Earthsiege games by Dynamix, with 8 bits per pixel. A DBM is one picture, a DBA a list of them, and a DCI a mouse pointer. The palette is in a separate [DPL file](../d/dynamix-palette.md), and nothing in the picture says which one.

## How to recognise it

The first 4 bytes tell the kind (hexadecimal): 0E 00 28 00 or, older, 00 00 28 00 for a picture, 01 00 28 00 for a list, 0B 00 28 00 for a pointer.

## Versions and variants

- **DBM:** one picture
- **DBA:** a list. The cockpit pictures of the first Earthsiege have the endings `.db0`, `.db1` and `.db2`.
- **DCI:** a mouse pointer
- **older header:** 00 00 28 00, with the fields after the height and width in other sizes

## What opens it

| Program | What it does |
|---|---|
| [Siege Studio](https://github.com/open-siege/siege-studio) | shows and converts all three kinds |
| [herc-works-mdk](https://github.com/Subject9x/herc-works-mdk) | reads and writes DBM and DBA of Earthsiege 2 |
| [earthsiege-cpp](https://github.com/Lost-Engines/earthsiege-cpp) | reads all three, also the older header; 4 of its 238 commits are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [herc-works-mdk, `DynamixBitmap.ksy`](https://github.com/Subject9x/herc-works-mdk/blob/1f66699118d4c0032259e8db708b5bfed50f44c7/docs/kaitai/DynamixBitmap.ksy): the structure as a Kaitai description
- [herc-works-mdk, `DynamixBitmapTransformer.java`](https://github.com/Subject9x/herc-works-mdk/blob/1f66699118d4c0032259e8db708b5bfed50f44c7/ES2Core/src/main/java/org/hercworks/core/io/transform/common/DynamixBitmapTransformer.java) and [`DynamixBitmapArrayTransformer.java`](https://github.com/Subject9x/herc-works-mdk/blob/1f66699118d4c0032259e8db708b5bfed50f44c7/ES2Core/src/main/java/org/hercworks/core/io/transform/common/DynamixBitmapArrayTransformer.java): code for one picture and for a list
- [Siege Studio, `bitmap.cpp`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/bmp/bitmap.cpp): code for DBM, DBA and DCI
- [earthsiege-cpp, `artwork.cpp`](https://github.com/Lost-Engines/earthsiege-cpp/blob/01e22c5cd7e590ff3de255a61c4ebfba35a844c4/src/resources/artwork.cpp): code for all kinds, with checks of the sizes
- [Earthsiege Exhumed, `FORMATS.md`](https://github.com/Lost-Engines/earthsiege-exhumed/blob/af4f279c3fc33f98870dadff5685656248b8c400/content/research/FORMATS.md): overview of the files of the first Earthsiege

## Samples

None recorded yet.

## Original software

- [Earthsiege, demo](https://archive.org/details/esdemo-eng), Dynamix, December 1994, for DOS
- [Earthsiege](https://archive.org/details/earthsiege-1996-sierra-online-ms-dos-cd-rom), the CD-ROM in the edition of 1996, for DOS, with a demo of Earthsiege 2
- [Earthsiege 2](https://archive.org/details/earthsiege2-dynamixsierra-pc), 1996, for Windows

The files stand inside the `.VOL` archives of the games.

## Related formats

- [Dynamix pictures (BMP, SCR)](../d/dynamix-bmp.md): the bitmaps of the maker's earlier games
- [PBMP palette image](../p/pbmp-palette-image.md): the bitmaps of the later ones
- [Earthsiege DFN font](../e/earthsiege-dfn.md): the fonts of the same games

## Technical specification

Numbers have the low byte first. The height comes before the width.

**Picture (0E 00 28 00)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | hexadecimal 0E 00 28 00 |
| 4 | 4 | size of what follows |
| 8 | 2 | height |
| 10 | 2 | width |
| 12 | 1 | bits per pixel: 8 |
| 13 | 1 | flags, meaning not known |
| 14 | 1 | not known |
| 15 | 4 | number of bytes of the pixels |
| 19 | 2 | Siege Studio: size of extra data; the others skip it |
| 21 | | pixels, one byte each, not packed |

**Older picture (00 00 28 00):** the same up to the width, then bits per pixel (2 bytes), flags (2 bytes) and the number of bytes of the pixels (4 bytes). The pixels start at offset 20.

**List (01 00 28 00):** the 4 bytes, the size of the rest (4 bytes) and the number of pictures (4 bytes). Whole pictures follow, each with its own header. If a picture ends at an odd place, one more byte stands before the next.

**Pointer (0B 00 28 00):** the 4 bytes, a 4-byte size and two 4-byte numbers without a known meaning. A picture with its own header starts at offset 16.

## Open questions and notes

- herc-works-mdk takes the number of pictures in a list as two numbers of 2 bytes, but its author asks in a comment whether it isn't one of 4.
- The Kaitai description has 4 bytes for the bits per pixel and 1 byte at the end of the header; the code of the same project has other sizes, with the same sum.
- earthsiege-cpp notes that `ICONS.DBA` states more bytes than it has.

## Sources

- Date: no source
- [herc-works-mdk, `DynamixBitmap.ksy`](https://github.com/Subject9x/herc-works-mdk/blob/1f66699118d4c0032259e8db708b5bfed50f44c7/docs/kaitai/DynamixBitmap.ksy)
- [herc-works-mdk, `DynamixBitmapTransformer.java`](https://github.com/Subject9x/herc-works-mdk/blob/1f66699118d4c0032259e8db708b5bfed50f44c7/ES2Core/src/main/java/org/hercworks/core/io/transform/common/DynamixBitmapTransformer.java)
- [`DynamixBitmapArrayTransformer.java`](https://github.com/Subject9x/herc-works-mdk/blob/1f66699118d4c0032259e8db708b5bfed50f44c7/ES2Core/src/main/java/org/hercworks/core/io/transform/common/DynamixBitmapArrayTransformer.java)
- [Siege Studio, `bitmap.cpp`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/bmp/bitmap.cpp)
- [earthsiege-cpp, `artwork.cpp`](https://github.com/Lost-Engines/earthsiege-cpp/blob/01e22c5cd7e590ff3de255a61c4ebfba35a844c4/src/resources/artwork.cpp)
- [Earthsiege Exhumed, `FORMATS.md`](https://github.com/Lost-Engines/earthsiege-exhumed/blob/af4f279c3fc33f98870dadff5685656248b8c400/content/research/FORMATS.md)
