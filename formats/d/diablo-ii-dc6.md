---
id: diablo-ii-dc6
name: "Diablo II DC6 graphics"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["dc6"]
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

# Diablo II DC6 graphics

The simple picture format of the game Diablo II. It is used for title screens, icons, items and the background of the inventory. A file can hold several frames for several directions. Only empty areas are packed, so the game can draw the pictures quickly.

## How to recognise it

The first 32-bit number is the version, 6. The file has no signature. The extension is `.dc6`.

## Versions and variants

The game can also use [DCC](../d/diablo-ii-dcc.md), which packs much better and loses a little quality.

## What opens it

| Program | What it does |
|---|---|
| [OpenDiablo2](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dc6/dc6.go) | open copy of the game's engine (Go); its library reads and writes the format |
| [dc6](https://github.com/OpenDiablo2/dc6) | the same decoder as a library of its own |
| [HellSpawner](https://github.com/gucio321/HellSpawner) | editor for the files of Diablo II; opens DC6, DCC, DT1 and DS1 |
| [qdc6](https://github.com/kambala-decapitator/qdc6) | converter |

## Documentation

- [OpenDiablo2: `dc6.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dc6/dc6.go): the order of the fields and the codes
- [Description for Kaitai Struct](https://gist.github.com/MarkKoz/874052801d7eddd1bb4a9b69cd1e9ac8): the fields and the meaning of the flags
- [Extracting Diablo II Animations](https://tristram-archives.github.io/diablo2_infodump/2013/just%20hosting%20these,%20Downloaded%20from%20Internet/documentation/extracting_diablo_2_animations.pdf), Paul Siramy: what the game uses DC6, DCC and the other files for

## Samples

None recorded yet.

## Original software

- [Diablo II demo](https://archive.org/details/DiabloIiDemo) (2000), Blizzard Entertainment

## Related formats

- [Diablo II DCC animation](../d/diablo-ii-dcc.md): packed animations of the same game
- [Diablo II DT1 tiles](../d/diablo-ii-dt1.md): tiles of the maps
- [Diablo CEL graphics](../d/diablo-cel.md) and [Diablo CL2 graphics](../d/diablo-cl2.md): the formats of the first game

## Technical specification

From OpenDiablo2's source and the Kaitai description. Numbers have 4 bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0 | version, 6 |
| 4 | flags: 1 serialised, 4 24-bit |
| 8 | encoding |
| 12 | 4 bytes that end the header |
| 16 | directions |
| 20 | frames in each direction |
| 24 | a pointer to each frame |

Each frame has a header and then its pixels:

| Offset | Meaning |
|---|---|
| 0 | flipped |
| 4, 8 | width and height |
| 12, 16 | offset in x and y |
| 20 | not known |
| 24 | place of the next frame |
| 28 | length of the pixels in bytes |

The rows start at the bottom. A byte with the highest bit set and other bits too gives the number of transparent pixels, up to 127. `80` ends the row. Any other byte is a count of pixels that follow as they are, one byte each. Three bytes end the frame. A pixel is a number in a palette, which is not in the file.

## Open questions and notes

None recorded yet.

## Sources

- [OpenDiablo2: `dc6.go`](https://github.com/OpenDiablo2/OpenDiablo2/blob/7f92c571bf04057a7fbdfb5d25a486f7d775e3c3/d2common/d2fileformats/d2dc6/dc6.go)
- [Description for Kaitai Struct](https://gist.github.com/MarkKoz/874052801d7eddd1bb4a9b69cd1e9ac8)
- [Extracting Diablo II Animations](https://tristram-archives.github.io/diablo2_infodump/2013/just%20hosting%20these,%20Downloaded%20from%20Internet/documentation/extracting_diablo_2_animations.pdf)
