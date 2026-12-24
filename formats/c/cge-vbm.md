---
id: cge-vbm
name: "CGE bitmap (VBM)"
also_known_as: ["Soltys VBM", "Sfinx VBM"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["vbm"]
mime_types: []
platforms: ["DOS"]
developers: ["L.K. Avalon"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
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

# CGE bitmap (VBM)

Pictures and sprites of two Polish adventure games by L.K. Avalon, Sołtys (1995) and Sfinx (1997). The pixels are stored as ready-made commands for the four planes of VGA mode X, so a file can only be drawn on a screen 320 pixels wide. The files are in the pair `VOL.CAT` and `VOL.DAT`.

## How to recognise it

There is no mark. The first 16-bit number is 0 or not 0 and tells whether a palette of 768 bytes follows the 8-byte header. The size of the file is then 8 + data size, or 776 + data size with a palette.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays both games from their original files |
| [scummvm-tools](https://github.com/scummvm/scummvm-tools) | `extract_cge` takes the files out of `VOL.DAT`; it doesn't convert them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cge/bitmap.cpp) and [`bitmap.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cge/bitmap.h)
- scummvm-tools: [`extract_cge.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/cge/extract_cge.cpp) and [`cge_structs.h`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/cge/cge_structs.h) for the archive

## Samples

None recorded yet.

## Original software

Sołtys (also "Soltys") and Sfinx, both DOS. ScummVM offers them for free on its [games page](https://www.scummvm.org/games/).

## Related formats

None known.

## Technical specification

All numbers are 16 bits, little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not 0: a palette follows the header |
| 2 | 2 | size of the picture data, n |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 768 or 0 | palette: 256 × red, green, blue, 8 bits each; the game uses the upper 6 |
| | n | picture data |

**Picture data:** four planes, one after the other. Plane 0 has the pixels in columns 0, 4, 8 and so on, plane 1 those in columns 1, 5, 9, and likewise for planes 2 and 3. Each plane is a row of commands. A command is a 16-bit number; the top two bits are the kind, the other 14 a count of bytes:

| Kind | Meaning |
|---|---|
| 00 | end of the plane |
| 01 | skip: that many places are left clear |
| 10 | repeat: one byte follows and is drawn count times |
| 11 | copy: count bytes follow |

Places run on over the whole screen: a plane has 80 bytes a row, so to get from the end of a row of the sprite to its next row the data skips 80 places minus the width in the plane.

**Hide table:** the last height × 4 bytes of the picture data are not commands. They hold two numbers for each row, `skip` and `hide`, which tell the game which part of the screen under the sprite to restore.

**In the archive** every byte of both files is changed by XOR with 0xA5. `VOL.CAT` is a tree of pages of 1,024 bytes. A page starts with the number of its entries and a page number, 2 bytes each:

- If the page number is 0xFFFF, the page lists files. An entry has 19 bytes: the name (13 bytes, ends with a zero), the place in `VOL.DAT` (4) and the size (2).
- If not, it lists other pages. An entry has 15 bytes: a name (13 bytes) and a page number (2). That page has the names from this one on. The page number at the start of the page is for the names before the first entry.

Page 0 is the root, and its entries lead to the pages with files.

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.scummvm.org/index.php/Soltys>
- <https://wiki.scummvm.org/index.php/Sfinx>
- [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cge/bitmap.cpp)
- [`bitmap.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cge/bitmap.h)
- [`extract_cge.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/cge/extract_cge.cpp)
- [`cge_structs.h`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/cge/cge_structs.h)
