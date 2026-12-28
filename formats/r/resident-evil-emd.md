---
id: resident-evil-emd
name: "Resident Evil EMD model"
also_known_as: ["EMD", "PLD", "PLW"]
kinds: ["3D model or scene"]
extensions: ["emd", "pld", "plw"]
mime_types: []
platforms: ["PlayStation", "Windows"]
developers: ["Capcom"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the first Resident Evil"
registry_ids:
  just_solve: "EMD (Resident Evil 1997)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Resident Evil EMD model

Enemies and other figures in the first three Resident Evil games (Biohazard in Japan) come in EMD files. One file holds the skeleton, the movements, the mesh and, in the first game, also the texture. PLD files hold the player and PLW files the player with a weapon in hand.

## How to recognise it

There is no identifier. The list of offsets at the end of the file (see below) is the best test.

## Versions and variants

- **Resident Evil**: sections for skeleton, animation, mesh and texture. The mesh is a [TMD](../p/playstation-tmd.md). Just Solve also describes files with six sections, with a second skeleton and animation.
- **Resident Evil 2**: morph data, then three pairs of animation and skeleton, then a mesh in another form, called MD1.
- **Resident Evil 3**: up to 15 sections, with a further form of the mesh (MD2) and of the animation.

## What opens it

| Program | What it does |
|---|---|
| biohazard-utils | .NET library that reads and writes these files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EMD (Resident Evil 1997), at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/EMD_(Resident_Evil_1997)): describes the files of the first game
- biohazard-utils: [EmdFile.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/EmdFile.cs), [Emr.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/Emr.cs) for the skeleton, [Edd1.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/Edd1.cs) for the animation, [Tmd.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/Tmd.cs) and [Md1.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/Md1.cs) for the meshes

## Samples

None recorded yet.

## Original software

- [Resident Evil 2, demos for PC](https://archive.org/details/re-2-demo.-7z) (1998, Windows)
- [Resident Evil 2](https://archive.org/details/ResidentEvil2USA) (Capcom, 1998, PlayStation): the American version, two discs
- [Resident Evil](https://archive.org/details/resident-evil-dinamic-multimedia-1997) (Dinamic Multimedia, 1997, Windows): the Spanish edition
- [Biohazard 3 Last Escape](https://archive.org/details/biohazard-3-last-escape-mediakite-digi-cube-pc_202203) (MediaKite, 16 June 2000, Windows): the Japanese edition
- [Resident Evil 3 Nemesis](https://archive.org/details/Resident_Evil_3_Nemesis_SLES-02532_PlayStation) (1999, PlayStation): the European version

## Related formats

- [PlayStation TMD model](../p/playstation-tmd.md) is the base of the mesh in the first game.
- [TIM (PlayStation graphics)](../t/tim-playstation-graphics.md) is the format of the texture.

## Technical specification

All numbers are little-endian. In the first game the offsets of the sections stand at the **end** of the file: four numbers of 32 bits for skeleton, animation, mesh and texture. In Resident Evil 2 and 3 the file begins with the offset and the number of entries of such a list.

**Skeleton.** It begins with four 16-bit numbers: the offset of the list of parts, the offset of the key frames, the number of parts and the length of one key frame. Then follow the places of the parts relative to their parents, three signed 16-bit numbers each. The list of parts has for each part the number of its children and the offset of their numbers, counted from the start of the list (16 bits each). The numbers of the children are bytes.

A key frame holds an offset and a speed, three signed 16-bit numbers each, and then three angles for each part.

**Animation.** It begins with one entry of 4 bytes for each movement: number of frames and offset of the first frame (16 bits each). The first offset divided by 4 gives the number of movements. A frame is a 32-bit number. Its lower bits are the number of a key frame, the upper bits are flags.

**Mesh of the first game.** Three 32-bit numbers (length, one of unknown meaning, number of objects) and the table of objects of 28 bytes as in a TMD file. The offsets count from the start of that table. All polygons are triangles of 28 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x34000609, the four packet bytes of a TMD textured triangle |
| 4 | 2 | U and V of the first corner |
| 6 | 2 | number of the colour table |
| 8 | 2 | U and V of the second corner |
| 10 | 2 | texture page |
| 12 | 2 | U and V of the third corner |
| 14 | 2 | not used |
| 16 | 12 | normal and corner, three times, 16 bits each |

**Mesh of the second game (MD1).** Objects come in pairs, one with triangles and one with four-sided pieces. The entry of an object has the offsets and counts of corners, normals and polygons and the offset of the texture data. A triangle is six 16-bit numbers and a four-sided piece eight: normal and corner in turn. The texture coordinates are kept apart, in the same order as in the first game.

## Open questions and notes

- The readers disagree on the frames of an animation. Just Solve takes the lower 16 bits as the number of the key frame, biohazard-utils the lower 12.
- The mesh of Resident Evil 3 was not studied for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/Resident_Evil_(1996_video_game)>
- [EMD (Resident Evil 1997), at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/EMD_(Resident_Evil_1997))
- [EmdFile.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/EmdFile.cs)
- [Emr.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/Emr.cs)
- [Edd1.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/Edd1.cs)
- [Tmd.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/Tmd.cs)
- [Md1.cs](https://github.com/IntelOrca/biohazard-utils/blob/6095aee3a9dd40576dece9c7598e37a003b5ab45/src/IntelOrca.Biohazard/Model/Md1.cs)
