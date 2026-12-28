---
id: alice-soft-cg-dat
name: "Alice Soft picture disk (ACG.DAT)"
also_known_as: ["?CG.DAT"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["dat"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Alice Soft"]
first_released: "<=1995"
date_basis: "sourced limit: ALICE_LD at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Alice Soft picture disk (ACG.DAT)

One file with the pictures of a game by the Japanese maker Alice Soft. The viewer ALICE_LD writes the name as `?CG.DAT`, as the first letter changes: `ACG.DAT`, `BCG.DAT` and so on, one for each disk. The pictures inside have formats of their own.

## How to recognise it

The name `ACG.DAT`. There is no signature. The first 2 bytes are the number of the block where the list of pictures starts, the next 2 the block where the list of places starts.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ALICE_LD](https://www.vector.co.jp/soft/dos/art/se011782.html) by chestnut-mt (PC-98, closed) | shows the pictures, also from several such files in one folder and pictures that are made of several numbers. It saves MAG with the help of another program |
| [system3-sdl2](https://github.com/kichikuou/system3-sdl2) (Windows, Linux, Android) | reads it while a game runs |

## Documentation

- [system3-sdl2, `dri.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/dri.cpp): the reader of the container, for `ACG.DAT` and other files of the games
- [system3-sdl2, `ags.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags.cpp): opens `ACG.DAT`
- [ALICE_LD at Vector](https://www.vector.co.jp/soft/dos/art/se011782.html), in Japanese

## Samples

None recorded yet.

## Original software

- [Rance IV](https://archive.org/details/rance4-pc98), Alice Soft, 1993, disks for the PC-98
- [AmbivalenZ](https://archive.org/details/ambivalenz), 1994, disks for the PC-98
- [Rance 4.1](https://archive.org/details/rance4.1), 1995, disks for the PC-98

None of them was opened for this page.

## Related formats

- [Alice Soft VSP](../a/alice-soft-vsp.md), [Alice Soft GL3 and GM3](../a/alice-soft-gl3.md) and [Alice Soft PMS](../a/alice-soft-pms.md): the pictures inside, by the engine of the game

## Technical specification

Numbers have 2 bytes, low byte first. The file is counted in blocks of 256 bytes, and the first block has the number 1.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | L: block of the list of pictures |
| 2 | 2 | block after this list |
| 4 | 2 each | blocks where the data of the pictures starts |

**List of pictures.** Two bytes for each picture, from picture 1 on: the file (1 is `A`, 2 is `B` and so on) and a place p in that file. A picture is missing if the first byte is 0 or 0x1A.

**Data.** In the file with that letter, 2 bytes at offset 2 × p are the first block of the data, and the next 2 bytes are the block behind it. As blocks count from 1, the data runs from byte (first − 1) × 256 up to byte (behind − 1) × 256.

## Open questions and notes

- This rests on the reader of one open engine. No file was opened

## Sources

- Date: [ALICE_LD at Vector](https://www.vector.co.jp/soft/dl/dos/art/se011782.html), whose file `a_ld21be.lzh` is of 18 April 1995
- [system3-sdl2, `dri.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/dri.cpp)
- [system3-sdl2, `ags.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags.cpp)
- [ALICE_LD at Vector](https://www.vector.co.jp/soft/dos/art/se011782.html)
