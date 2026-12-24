---
id: nxengine-sif
name: "NXEngine sprite information (SIF)"
also_known_as: ["SIF", "SIF2"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sif"]
mime_types: []
platforms: []
developers: ["NXEngine project"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader", "samples"]
---

# NXEngine sprite information (SIF)

The list of sprites for NXEngine, an open rewrite of the program behind the game Cave Story. The file has no pixels of its own: it says where each frame lies in the sheets of pictures and which parts can be touched.

## How to recognise it

The first four bytes are the letters `2FIS`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NXEngine](https://github.com/libretro/nxengine-libretro) | reads the file for the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sif.h](https://github.com/libretro/nxengine-libretro/blob/fd1c0686f8b4c0aea9b5addbc077e3ad7da23bb7/nxengine/siflib/sif.h) and [sifloader.cpp](https://github.com/libretro/nxengine-libretro/blob/fd1c0686f8b4c0aea9b5addbc077e3ad7da23bb7/nxengine/siflib/sifloader.cpp), the container
- [sectSprites.cpp](https://github.com/libretro/nxengine-libretro/blob/fd1c0686f8b4c0aea9b5addbc077e3ad7da23bb7/nxengine/siflib/sectSprites.cpp), the sprites
- [sectStringArray.cpp](https://github.com/libretro/nxengine-libretro/blob/fd1c0686f8b4c0aea9b5addbc077e3ad7da23bb7/nxengine/siflib/sectStringArray.cpp), the lists of names

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From NXEngine's own source. No independent reader was found. Numbers are little-endian.

The file begins with `2FIS` and the number of sections (1 byte). Then each section has 9 bytes: kind (1 byte), position from the start of the file (4 bytes) and length (4 bytes).

| Kind | Content |
|---|---|
| 0 | the last session of the editor SIFEdit |
| 1 | file names of the sheets |
| 2 | the sprites |
| 3 | names of the sprites |
| 4 | names of groups |
| 5 | comments |
| 6 | paths |
| 7 | names of the directions |

A list of names starts with the number of names (2 bytes). Each name has its length (1 byte; 255 means that two more bytes hold the length) and then the letters.

The sprite section starts with the number of sprites (2 bytes). Each sprite has:

| Field | Size |
|---|---|
| width, height, number of the sheet, frames, directions (at most 4) | 1 byte each |
| box around the sprite, solid box | 4 numbers of 2 bytes each |
| starting point | 2 numbers of 2 bytes |
| four lists of points that stop it at the left, right, top and bottom | number of points (1 byte), then 4 bytes per point |
| the frames | see below |

A frame has one entry per direction. It starts with the position in the sheet (two numbers of 2 bytes). Marked fields follow: `01` drawing point, `02` action point, `03` second action point, `04` a box for this frame alone. `00` ends the entry. A field that is left out is zero.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [sif.h](https://github.com/libretro/nxengine-libretro/blob/fd1c0686f8b4c0aea9b5addbc077e3ad7da23bb7/nxengine/siflib/sif.h)
- [sifloader.cpp](https://github.com/libretro/nxengine-libretro/blob/fd1c0686f8b4c0aea9b5addbc077e3ad7da23bb7/nxengine/siflib/sifloader.cpp)
- [sectSprites.cpp](https://github.com/libretro/nxengine-libretro/blob/fd1c0686f8b4c0aea9b5addbc077e3ad7da23bb7/nxengine/siflib/sectSprites.cpp)
- [sectStringArray.cpp](https://github.com/libretro/nxengine-libretro/blob/fd1c0686f8b4c0aea9b5addbc077e3ad7da23bb7/nxengine/siflib/sectStringArray.cpp)
