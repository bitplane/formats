---
id: diablo-ii-dcc
name: "Diablo II DCC animation"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["dcc"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Blizzard North"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game, from Paul Siramy's tutorial"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "MIME type"]
---

# Diablo II DCC animation

The packed animations of the game Diablo II. A file holds one part of a figure, such as a sword, in all directions of one movement. The game puts the parts together. By Paul Siramy's tutorial the packing loses a little quality, but almost nobody can see it.

## How to recognise it

The first byte is `74` (hexadecimal). The byte after it is the version, and the third gives the number of directions. The extension is `.dcc`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenDiablo2](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dcc/dcc.go) | open copy of the game's engine (Go); reads the format, but not files with "optional data" or frames that are stored from the bottom up |
| [HellSpawner](https://github.com/gucio321/HellSpawner) | editor for the files of Diablo II; opens DC6, DCC, DT1 and DS1 |

## Documentation

- [OpenDiablo2: `dcc.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dcc/dcc.go), [`dcc_direction.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dcc/dcc_direction.go) and [`dcc_direction_frame.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dcc/dcc_direction_frame.go): the whole decoder
- [Extracting Diablo II Animations](https://tristram-archives.github.io/diablo2_infodump/2013/just%20hosting%20these,%20Downloaded%20from%20Internet/documentation/extracting_diablo_2_animations.pdf), Paul Siramy: how the game combines DCC, COF and DAT files. He names a description of DCC by Bilian Belchev, which was not found for this page

## Samples

None recorded yet.

## Original software

- [Diablo II demo](https://archive.org/details/DiabloIiDemo) (2000), Blizzard Entertainment

## Related formats

- [Diablo II DC6 graphics](../d/diablo-ii-dc6.md): the simple format of the same game
- [Diablo II DT1 tiles](../d/diablo-ii-dt1.md): tiles of the maps

## Technical specification

From OpenDiablo2's source. The header, with the low byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `74` |
| 1 | 1 | version |
| 2 | 1 | number of directions |
| 3 | 4 | frames in each direction |
| 7 | 4 | 1 |
| 11 | 4 | full size |
| 15 | 4 each | place of each direction |

A direction is a stream of bits. It starts with the full size (32 bits) and 2 bits of flags. Seven codes of 4 bits follow. They say how many bits the fields of a frame have. The codes 0 to 15 mean 0, 1, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 26, 28, 30 and 32 bits. The fields of a frame are:

1. a value that is not known
2. width
3. height
4. offset in x, with sign
5. offset in y, with sign
6. number of optional bytes
7. number of packed bytes

One more bit says whether the frame is stored from the bottom up. After the frames come the lengths of up to four streams, 20 bits each, and 256 bits that say which colours of the palette are used.

The pictures are cut into cells of 4 by 4 pixels. A cell has at most four colours.

| Stream | What it holds | Present |
|---|---|---|
| equal cells | one bit: the cell is the same as in the last frame | flag 2 |
| pixel mask | four bits: which of the four colours of the cell change | always |
| encoding type | one bit: how the new colours are written | flag 1 |
| raw pixel codes | new colours with 8 bits | flag 1 |
| pixel codes and displacement | new colours as steps of 4 bits from the last one, then the pixels with 1 or 2 bits | always, the rest of the data |

A step of 15 means that another step follows and is added.

## Open questions and notes

None recorded yet.

## Sources

- [OpenDiablo2: `dcc.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dcc/dcc.go)
- [`dcc_direction.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dcc/dcc_direction.go)
- [`dcc_direction_frame.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dcc/dcc_direction_frame.go)
- [Extracting Diablo II Animations](https://tristram-archives.github.io/diablo2_infodump/2013/just%20hosting%20these,%20Downloaded%20from%20Internet/documentation/extracting_diablo_2_animations.pdf)
