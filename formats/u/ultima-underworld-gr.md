---
id: ultima-underworld-gr
name: "Ultima Underworld GR picture file"
also_known_as: ["GR", "CR", "SR", "AR"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["gr", "cr", "sr", "ar"]
mime_types: []
platforms: ["DOS"]
developers: ["Blue Sky Productions"]
first_released: "<=1992"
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

# Ultima Underworld GR picture file

Small pictures of the role-playing games Ultima Underworld and Ultima Underworld II: objects, faces, buttons, doors and parts of the screen. A file holds a numbered list of pictures of different sizes. They have 256 or 16 colours, and the 16-colour ones may be packed in a way of their own.

## How to recognise it

There is no signature. The first byte is a kind (1 for `.gr`), then come a 16-bit number of pictures and a 32-bit place for each. The first place is usually 3 + 4 × the number of pictures.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Underworld Adventures | a rebuilt engine and tools (C++); `ImageLoader.cpp` reads the pictures |
| UnderworldExporter | a level viewer made with Unity (C#); `GRLoader.cs` reads the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Underworld Adventures, `uw-formats.txt`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt): notes on all of the games' files
- [Underworld Adventures, `ImageLoader.cpp`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/source/import/ImageLoader.cpp): the reader
- [UnderworldExporter, `GRLoader.cs`](https://github.com/hankmorgan/UnderworldExporter/blob/64f5c2310e95c2e507725b9c69955e645b80de0b/UnityScripts/scripts/Loaders/GRLoader.cs) and [`DataLoader.cs`](https://github.com/hankmorgan/UnderworldExporter/blob/64f5c2310e95c2e507725b9c69955e645b80de0b/UnityScripts/scripts/Loaders/DataLoader.cs): a second reader with the same results

## Samples

- [Ultima Underworld, demo](https://archive.org/details/msdos_UWDEMO_shareware): 31 `.GR` files, such as [`COMPASS.GR`](https://archive.org/download/msdos_UWDEMO_shareware/UWDEMO.zip/DATA%2FCOMPASS.GR) (5,846 bytes), [`OBJECTS.GR`](https://archive.org/download/msdos_UWDEMO_shareware/UWDEMO.zip/DATA%2FOBJECTS.GR) (29,452) and [`DOORS.GR`](https://archive.org/download/msdos_UWDEMO_shareware/UWDEMO.zip/DATA%2FDOORS.GR) (26,748)

## Original software

- [Ultima Underworld, demo](https://archive.org/details/msdos_UWDEMO_shareware), DOS
- [Ultima Underworld: The Stygian Abyss](https://archive.org/details/003525-UltimaUnderworldTheStygianAbyss), 1992, DOS, images of the 5 floppy disks
- [Ultima Underworld 1 and 2](https://archive.org/details/UltimaUnderworld12USA), 1993, DOS

## Related formats

- [Ultima Underworld BYT picture](../u/ultima-underworld-byt.md): the full-screen pictures
- [Ultima Underworld texture file](../u/ultima-underworld-tr.md): wall and floor pieces
- [Ultima Underworld creature animation](../u/ultima-underworld-critter.md): the creatures, packed the same way with 5-bit codes

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 1 | kind of file: 1 `.gr`, 2 `.tr`, 3 `.cr`, 4 `.sr`, 5 `.ar` |
| 1 | 2 | number of pictures |
| 3 | 4 each | place of each picture from the start of the file |

An empty number has the same place as the next one, or a place at or behind the end of the file.

**Picture.**

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 1 | type: 4 = 8 bits, not packed; 8 = 4 bits, packed; 10 = 4 bits, not packed |
| 1 | 1 | width |
| 2 | 1 | height |
| 3 | 1 | only in types 8 and 10: number of the small palette |
| 3 or 4 | 2 | length: in half bytes for type 8, in bytes for types 4 and 10 |

The pixels follow at 5 (type 4) or 6. They go row by row from the top left. In 4-bit pictures the upper half of a byte comes first, and rows aren't filled up to whole bytes.

`panels.gr` is different: its pictures have no header. In the first game there are three of 83 × 114 pixels and one of 3 × 120, in the second game the sizes are 79 × 112 and 3 × 112. They have 8 bits per pixel.

**Packing.** The data is read as a stream of 4-bit numbers. Repeats and copies take turns, and a repeat comes first. Each starts with a count:

- one number. If it is 0, the next two numbers make an 8-bit count, upper half first
- if that is 0 too, the next three numbers make a 12-bit count

For a repeat:

- count 1: nothing is repeated, go to a copy
- count 2: another count follows. It says how many repeats come one after another, without copies between them
- any other count: the next number is a pixel, and it is repeated that many times

For a copy, as many pixels as the count says follow. Nothing is added to the counts. The picture ends when width × height pixels are there.

**Colours.** `pals.dat` holds the main palettes, 8 in the first game and 11 in the second. Each has 256 colours of three bytes (red, green, blue) from 0 to 63. `allpals.dat` holds the small palettes: 16 bytes each, which are colour numbers in main palette 0. Colour 0 is clear.

## Open questions and notes

- The document counts 31 small palettes. The reader of Underworld Adventures loads 32 and takes number 0 for anything higher.
- The document also names type 6, with 5-bit numbers. It belongs to the creature files.

## Sources

- [Wikipedia, "Ultima Underworld: The Stygian Abyss"](https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss): maker and release date
- [Underworld Adventures, `uw-formats.txt`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt)
- [Underworld Adventures, `ImageLoader.cpp`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/source/import/ImageLoader.cpp)
- [UnderworldExporter, `GRLoader.cs`](https://github.com/hankmorgan/UnderworldExporter/blob/64f5c2310e95c2e507725b9c69955e645b80de0b/UnityScripts/scripts/Loaders/GRLoader.cs)
- [`DataLoader.cs`](https://github.com/hankmorgan/UnderworldExporter/blob/64f5c2310e95c2e507725b9c69955e645b80de0b/UnityScripts/scripts/Loaders/DataLoader.cs)
