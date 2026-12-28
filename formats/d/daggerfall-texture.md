---
id: daggerfall-texture
name: "Daggerfall texture (TEXTURE.nnn)"
also_known_as: ["Redguard software texture bank", "Arena2 texture"]
kinds: ["texture", "animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1996"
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

# Daggerfall texture (TEXTURE.nnn)

The textures, creatures and other pictures of The Elder Scrolls II: Daggerfall (1996), in files called `TEXTURE.000`, `TEXTURE.001` and so on. One file holds many pictures, and a picture can have several frames. The Elder Scrolls Adventures: Redguard (1998) has the same kind of file for its version without a 3D card.

## How to recognise it

There is no signature. The file has a number for its extension, and a name in plain letters from the third byte on. The first record header is at byte 26.

## Versions and variants

Three ways of storing pixels occur, told apart by the packing field: plain, plain with several frames, and packed by lines (0x0108 and 0x1108).

The two games use the same headers. The Redguard notes add a second meaning for bits of the packing field, see below.

## What opens it

| Program | What it does |
|---|---|
| [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity) | a new engine for Daggerfall, reads the files |
| [DFUtils](https://github.com/uesp/dfutils) | older editing tools for Daggerfall, with a reader for these files |
| [redguard-preservation](https://github.com/michidk/redguard-preservation) | converts the files of Redguard |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Daggerfall Unity, [`TextureFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/TextureFile.cs)
- DFUtils, [`dftextimg.cpp`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dftextimg.cpp)
- Redguard Preservation, [Software texture banks](https://github.com/michidk/redguard-preservation/blob/b1c4320a71a8ce021d78312de93f1445d7a2d9ac/docs/formats/TEXTURE.md)

## Samples

- [Daggerfall](https://archive.org/details/1996_10_10_Daggerfall): `DAGGER/ARENA2/TEXTURE.000` of 6 September 1996 (not opened)

## Original software

- [Daggerfall](https://archive.org/details/1996_10_10_Daggerfall), Bethesda Softworks, the CD, with files of September 1996, for DOS
- [Daggerfall 1.0.165](https://archive.org/details/the-elder-scrolls-chapter-ii-daggerfall-us-1996-dos-1.0.165), the American CD, for DOS
- [Redguard, demo](https://archive.org/details/REDGUARDDemo), 1998. Whether it holds pictures of this kind was not checked

None of them was opened for this page.

## Related formats

- [CFA animation (The Elder Scrolls)](../d/daggerfall-cfa.md): animations of the same game and of the one before it
- [Bethesda BSI texture](../b/bethesda-bsi-texture.md): the other texture format of Redguard

## Technical specification

Numbers have the low byte first.

**File:** number of pictures (2 bytes), name (24 bytes, ended by 0), then a record of 20 bytes for each picture, from byte 26 on:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | unknown; in Redguard the second byte is a colour number |
| 2 | 4 | place of the picture header, from the start of the file |
| 6 | 14 | unknown |

**Picture header**, 28 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | x offset |
| 2 | 2 | y offset |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | packing |
| 10 | 4 | size |
| 14 | 4 | place of the pixels, from the start of this header |
| 18 | 2 | unknown |
| 20 | 2 | number of frames |
| 22 | 2 | unknown; in Redguard, how long a frame stays, in milliseconds |
| 24 | 2 | scale, x |
| 26 | 2 | scale, y |

A pixel is a byte that picks a colour from a palette outside the file, for Daggerfall `ART_PAL.COL`.

**Plain, one frame:** the rows are 256 bytes apart, however narrow the picture is. What lies between two rows can belong to other pictures. In Redguard, this holds only if bit 11 (0x0800) of the packing field is set. If not, the rows follow each other directly.

**Plain, several frames:** first a 4-byte place for each frame, counted from the start of the pixels. A frame has its own width and height (2 bytes each), then the rows. A row is made of pairs: a byte with a number of clear pixels, a byte with a number of plain pixels, and those pixels. The pairs go on until the row is full. Clear pixels become colour 0.

**Packed by lines (0x0108 and 0x1108):** first 4 bytes for each row, for all the frames one after another: the place of the row in 2 bytes, counted from the start of the picture header, and 2 bytes that say how it is stored. 0x8000 means packed, 0 plain. A packed row begins with its width (2 bytes). Then come runs with a signed 2-byte count in front:

- above 0: that many plain bytes follow
- below 0: one byte follows, to be repeated that many times

**Single colours:** `TEXTURE.000` and `TEXTURE.001` of Daggerfall have no pixels. Each entry stands for one colour: entry n of the first file for colour n, of the second for colour 128 + n. Redguard's reader takes the colour from the second byte of the record instead, if the place of the picture is 0.

## Open questions and notes

- Daggerfall Unity leaves out `TEXTURE.215`, `TEXTURE.217` and `TEXTURE.436`, as it can't read them.
- For a plain picture with one frame, both Daggerfall readers always step 256 bytes a row. Only the Redguard notes tie this to a bit.
- The Redguard notes also say that bit 8 of the packing field makes colour 0 clear. In Daggerfall the same bit is part of the two values for packed rows.
- The Redguard project says that it was made with the help of an AI. The two Daggerfall readers don't depend on it.
- The older reader takes the row places for later frames from the table of the first frame. Daggerfall Unity moves on by the number of rows for each frame, and the text above follows it.
- The Elder Scrolls wiki (UESP) also describes the format (not checked: the site refuses automated readers).

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_II:_Daggerfall> (1996), <https://en.wikipedia.org/wiki/The_Elder_Scrolls_Adventures:_Redguard> (1998)
- [`BaseImageFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/BaseImageFile.cs)
- [`dftextimg.h`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dftextimg.h)
- [`dftexture.h`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dftexture.h)
- [`software_texture.rs`](https://github.com/michidk/redguard-preservation/blob/b1c4320a71a8ce021d78312de93f1445d7a2d9ac/src/import/software_texture.rs)
- [`TextureFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/TextureFile.cs)
- [`dftextimg.cpp`](https://github.com/uesp/dfutils/blob/5ba30e7bf800ee6dcfb78508542ae0a63dc11d34/Common/dftextimg.cpp)
- [Software texture banks](https://github.com/michidk/redguard-preservation/blob/b1c4320a71a8ce021d78312de93f1445d7a2d9ac/docs/formats/TEXTURE.md)
