---
id: ultima-underworld-byt
name: "Ultima Underworld BYT picture"
also_known_as: ["BYT", "byt.ark"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["byt", "ark"]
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

# Ultima Underworld BYT picture

Full-screen pictures of the role-playing game Ultima Underworld: title, main screen, character screen and end pictures. A file is nothing but 320 × 200 pixels of one byte. The second game keeps the same pictures in one packed archive, `byt.ark`.

## How to recognise it

A `.byt` file has no header and is exactly 64,000 bytes long.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Ultima Underworld | one file per picture, not packed | [`uw-formats.txt`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt) |
| Ultima Underworld II | all pictures in `byt.ark`, packed | [`uw-formats.txt`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt) |

## What opens it

| Program | What it does |
|---|---|
| Underworld Adventures | a rebuilt engine and tools (C++) |
| UnderworldExporter | a level viewer made with Unity (C#); `BytLoader.cs` reads both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Underworld Adventures, `uw-formats.txt`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt): the files, their palettes and the packing
- [UnderworldExporter, `BytLoader.cs`](https://github.com/hankmorgan/UnderworldExporter/blob/64f5c2310e95c2e507725b9c69955e645b80de0b/UnityScripts/scripts/Loaders/BytLoader.cs) and [`DataLoader.cs`](https://github.com/hankmorgan/UnderworldExporter/blob/64f5c2310e95c2e507725b9c69955e645b80de0b/UnityScripts/scripts/Loaders/DataLoader.cs): a second reader, with the unpacker

## Samples

- [Ultima Underworld, demo](https://archive.org/details/msdos_UWDEMO_shareware): three `.BYT` files of 64,000 bytes each: [`BLNKMAP.BYT`](https://archive.org/download/msdos_UWDEMO_shareware/UWDEMO.zip/DATA%2FBLNKMAP.BYT), [`DMAIN.BYT`](https://archive.org/download/msdos_UWDEMO_shareware/UWDEMO.zip/DATA%2FDMAIN.BYT) and [`PRESD.BYT`](https://archive.org/download/msdos_UWDEMO_shareware/UWDEMO.zip/DATA%2FPRESD.BYT)

## Original software

- [Ultima Underworld, demo](https://archive.org/details/msdos_UWDEMO_shareware), DOS
- [Ultima Underworld: The Stygian Abyss](https://archive.org/details/003525-UltimaUnderworldTheStygianAbyss), 1992, DOS, images of the 5 floppy disks
- [Ultima Underworld 1 and 2](https://archive.org/details/UltimaUnderworld12USA), 1993, DOS

## Related formats

- [Ultima Underworld GR picture file](../u/ultima-underworld-gr.md): the small pictures
- [Ultima Underworld cutscene](../u/ultima-underworld-cutscene.md): the film scenes

## Technical specification

**`.byt` file.** 320 × 200 colour numbers, row by row from the top left. The palette comes from `pals.dat` (256 colours of three bytes, red, green, blue, from 0 to 63). The document gives these palette numbers:

| File | Palette |
|---|---:|
| `blnkmap.byt` | 1 |
| `chargen.byt` | 3 |
| `conv.byt`, `main.byt` | 0 |
| `opscr.byt` | 2 |
| `pres1.byt`, `pres2.byt` | 5 |
| `win1.byt`, `win2.byt` | 7 |
| `dmain.byt` (demo) | 0 |
| `presd.byt` (demo) | 5 |

**`byt.ark`.** Numbers are little-endian. The archive has 11 entries, 9 of them used.

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 2 | number of entries |
| 2 | 4 | not known |
| 6 | 4 each | place of each entry |
| then | 4 each | flags; bit 1 set means packed |
| then | 4 each | length in the file |
| then | 4 each | space kept for the entry |

**Packing.** A packed entry starts with 4 bytes. The document says to ignore them; UnderworldExporter takes them as the unpacked length. Then come groups of a flag byte and eight items, lowest bit first:

- 1: one byte to copy as it is
- 0: two bytes, a copy of earlier data. The low half of the second byte + 3 is the number of bytes. The first byte and, above it, the high half of the second byte make a 12-bit place

The place + 18 is a place in a block of 4,096 bytes. It is moved in steps of 4,096 until it is before the point now being written and at most 4,096 bytes back. If it would be before the start of the data, UnderworldExporter writes zeros.

## Open questions and notes

- UnderworldExporter uses other palette numbers for some files (for example 9 for `chargen.byt` and 6 for `opscr.byt`). It has its own palette list, so its numbers may not be places in `pals.dat`. That wasn't checked.

## Sources

- [Wikipedia, "Ultima Underworld: The Stygian Abyss"](https://en.wikipedia.org/wiki/Ultima_Underworld:_The_Stygian_Abyss): maker and release date
- [Underworld Adventures, `uw-formats.txt`](https://github.com/vividos/UnderworldAdventures/blob/3a59bbcfeb0b4daf92b4987a861a715477ef2490/uwadv/docs/uw-formats.txt)
- [UnderworldExporter, `BytLoader.cs`](https://github.com/hankmorgan/UnderworldExporter/blob/64f5c2310e95c2e507725b9c69955e645b80de0b/UnityScripts/scripts/Loaders/BytLoader.cs)
- [`DataLoader.cs`](https://github.com/hankmorgan/UnderworldExporter/blob/64f5c2310e95c2e507725b9c69955e645b80de0b/UnityScripts/scripts/Loaders/DataLoader.cs)
