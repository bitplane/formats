---
id: colin-mcrae-rally-2-bfl
name: "BFL car file (Colin McRae Rally 2)"
also_known_as: []
kinds: ["texture", "document, catalogue or container"]
extensions: ["bfl"]
mime_types: []
platforms: ["Windows"]
developers: ["Codemasters"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game's disc"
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

# BFL car file (Colin McRae Rally 2)

The textures of the cars in Colin McRae Rally 2. A file has all textures of a car: DDS pictures in the large set, TGA pictures in the small one.

## How to recognise it

The files lie in the folder `Game\Cars` and have names such as `focA1.BFL`. The letter `A` stands for the set with large pictures and `C` for the one with small ones. The file starts with `CMPR`, or with the mark of gzip if it is packed.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenCMR2](https://github.com/pablocpas/OpenCMR2/tree/feb8e8e603c3812f9de16f6e4f7dbd8ee8c881e9), with source | the game itself for current systems, made from the original program; reads the files of the game |
| BFL Works | takes the pictures out and packs them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Unpacking your textures](https://archive.kontek.net/cmr2.sportplanet.gamespy.com/guide/paint2.shtm), and [packing them](https://archive.kontek.net/cmr2.sportplanet.gamespy.com/guide/paint3.shtm), Rally Online with CMR2
- Source of OpenCMR2: [BFL.h](https://github.com/pablocpas/OpenCMR2/blob/feb8e8e603c3812f9de16f6e4f7dbd8ee8c881e9/game/BFL.h), [FileBuffer.cpp](https://github.com/pablocpas/OpenCMR2/blob/feb8e8e603c3812f9de16f6e4f7dbd8ee8c881e9/game/FileBuffer.cpp) and [GenericFileLoader.cpp](https://github.com/pablocpas/OpenCMR2/blob/feb8e8e603c3812f9de16f6e4f7dbd8ee8c881e9/game/GenericFileLoader.cpp)

## Samples

None recorded yet.

## Original software

- [Colin McRae Rally 2.0, European disc](https://archive.org/details/cmr-2.0-europe-en-fr-de-it-es) (2000) for Windows
- [Demo](https://archive.org/details/cmr2pcdemo) (2000), with the Ford Focus only

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md) and [TGA](../t/tga.md): the pictures inside

## Technical specification

From the source of OpenCMR2. The game uses the same container for its tracks, sounds, menus and texts. Numbers have 4 bytes.

| Offset | Content |
|---|---|
| 0 | `CMPR` |
| 4 | size of all that follows |
| 8 | the files, then the list of files, then the place of the list |

The last 4 bytes say where the list starts, counted from offset 8. It runs up to these 4 bytes. Each entry has:

| Bytes | Content |
|---|---|
| 4 | size of the file |
| 4 | place of the file, counted from offset 8 |
| 4 | length of the name |
| | the name in small letters, filled up to a multiple of 4 bytes |

A list with the ending `.BWD` that BFL Works makes is needed to pack the pictures again. The whole file can be packed with gzip, and the game reads it with or without. Without, it is about four times as long.

## Open questions and notes

None recorded yet.

## Sources

- Date: [the disc of 2000](https://archive.org/details/cmr-2.0-europe-en-fr-de-it-es)
- [Unpacking your textures](https://archive.kontek.net/cmr2.sportplanet.gamespy.com/guide/paint2.shtm)
- [Painting and packing](https://archive.kontek.net/cmr2.sportplanet.gamespy.com/guide/paint3.shtm)
- [Source of OpenCMR2](https://github.com/pablocpas/OpenCMR2/tree/feb8e8e603c3812f9de16f6e4f7dbd8ee8c881e9)
