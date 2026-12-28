---
id: nexustk-epf
name: "EPF image (Nexus: The Kingdom of the Winds, Dark Ages)"
also_known_as: ["EPF"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["epf"]
mime_types: []
platforms: ["Windows"]
developers: ["Nexon"]
first_released: "<=1998"
date_basis: "sourced limit: the year Nexus came out in North America; in Korea it is of 1996"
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

# EPF image (Nexus: The Kingdom of the Winds, Dark Ages)

Sets of 8-bit pictures from the clients of the online games Nexus: The Kingdom of the Winds (NexusTK) and Dark Ages. A file holds the frames of a creature, a set of tiles or parts of the screen. The palette is a separate file.

## How to recognise it

There is no signature. The number at offset 8, plus 12, plus 16 for each frame gives the file length. Some Dark Ages files are 16 bytes longer.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TKViewer](https://github.com/DizzyThermal/TKViewer) | shows the NexusTK files with their palettes |
| [dalib](https://github.com/eriscorp/dalib) | library for the Dark Ages files; some commits (7 of 187) are marked as written with Claude |
| [Talos](https://github.com/adambraly/Talos) | reads the Dark Ages files |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures, with size and palette taken from the lists in the archive |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TKViewer, README](https://github.com/DizzyThermal/TKViewer/blob/35c4dd4bb59abbae19d4ff1514b29217f2c82172/README.md): EPF, both kinds of PAL, and the tables that choose palettes
- [TKViewer, `Stencil.java`](https://github.com/DizzyThermal/TKViewer/blob/35c4dd4bb59abbae19d4ff1514b29217f2c82172/common/src/main/java/com/gamemode/tkviewer/resources/Stencil.java): the mask that follows each picture
- [darkages-741-re, `epf.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/epf.md): how the Dark Ages client reads the file; the repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`)
- [Project1998, `Reverse-Engineering.md`](https://github.com/project1998/Project1998/blob/d8b8720ed6fe744c45414251846764cc0469eb6e/docs/5.x/Reverse-Engineering.md): notes on the NexusTK client; this repository also has such files
- [dalib, `EpfFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/EpfFile.cs): a reader and writer
- [Talos, `EPF.cs`](https://github.com/adambraly/Talos/blob/4034d9e6e043a5b6e1b83d24ba1eb5cfe34e835f/Capricorn/Drawing/EPF.cs): another reader

## Samples

None recorded yet.

## Original software

Installers of the game clients:

- [Nexus TK 4.66](https://archive.org/details/nexus-tk-v-4.66.7z), Windows, May 2000
- [Nexus TK 7.01](https://archive.org/details/nexus-tk-701single), Windows
- [Nexus TK, several versions](https://archive.org/details/NexusTKKruSetups), Windows
- [Dark Ages 7.39 to 7.41](https://archive.org/details/DarkAgesKruSetups), Windows

## Related formats

- [Dark Ages MPF creature](../d/dark-ages-mpf.md), [Dark Ages SPF image](../d/dark-ages-spf.md), [Dark Ages EFA effect](../d/dark-ages-efa.md), [Dark Ages HPF image](../d/dark-ages-hpf.md): the other picture formats of Dark Ages
- [Candy Soft EPF picture](../c/candy-soft-epf.md): a different format with the same ending

## Technical specification

Numbers are stored with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of frames |
| 2 | 2 | width of the whole picture |
| 4 | 2 | height of the whole picture |
| 6 | 2 | not known |
| 8 | 4 | length of the pixel part |
| 12 | | pixel part, then the frame table |

Each frame has 16 bytes in the table:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | top, signed |
| 2 | 2 | left |
| 4 | 2 | bottom; the first row that is no longer part of the frame |
| 6 | 2 | right, counted the same way |
| 8 | 4 | place of the pixels, counted from byte 12 |
| 12 | 4 | place of the mask, counted from byte 12 |

The width is right less left, the height is bottom less top. The pixels are one byte each, row by row from the top, without packing.

**Mask.** In the NexusTK files a mask says which pixels are drawn. It holds a list of bytes for each row, ended by a zero. A byte above 0x80 means that this many pixels are drawn (the byte less 0x80). A byte below that means that this many are left out. A row with nothing but the zero is empty. The mask only describes the picture; it doesn't shorten the pixels.

Dark Ages uses colour 0 as the clear colour instead.

**Palettes of NexusTK** (`.pal`) start with `DLPalette`. After it come 15 unknown bytes, one byte with the number of animated colours, 7 unknown bytes, 2 bytes for each animated colour, and then 256 colours of 4 bytes: red, green, blue and one more. A packed file starts with the number of palettes in 4 bytes and holds that many of these blocks. Tables with the ending `.tbl` say which palette a frame uses.

**Palettes of Dark Ages** are 768 bytes: red, green, blue for 256 colours, each from 0 to 255.

**Positions in Dark Ages.** A `.tbl` file with the same name can hold two numbers of 2 bytes for each frame: the x and y of the point where the frame is anchored.

## Open questions and notes

- TKViewer, dalib and darkages-741-re read the four edges as top, left, bottom, right. Talos and Project1998 read them as left, top, right, bottom. The first order fits the frames that players upload as portraits: darkages-741-re says that the client wants 56 pixels between the first and third number and 48 between the second and fourth.
- TKViewer's README names the height before the width in the header. Its own code reads the width first, like the other readers.
- darkages-741-re says that ordinary drawing in Dark Ages uses the second place only to find where data ends.

## Sources

- Date, maker: [Wikipedia: Nexus: The Kingdom of the Winds](https://en.wikipedia.org/wiki/Nexus:_The_Kingdom_of_the_Winds)
- [TKViewer, README](https://github.com/DizzyThermal/TKViewer/blob/35c4dd4bb59abbae19d4ff1514b29217f2c82172/README.md)
- [TKViewer, `Stencil.java`](https://github.com/DizzyThermal/TKViewer/blob/35c4dd4bb59abbae19d4ff1514b29217f2c82172/common/src/main/java/com/gamemode/tkviewer/resources/Stencil.java)
- [darkages-741-re, `epf.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/epf.md)
- [Project1998, `Reverse-Engineering.md`](https://github.com/project1998/Project1998/blob/d8b8720ed6fe744c45414251846764cc0469eb6e/docs/5.x/Reverse-Engineering.md)
- [dalib, `EpfFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/EpfFile.cs)
- [Talos, `EPF.cs`](https://github.com/adambraly/Talos/blob/4034d9e6e043a5b6e1b83d24ba1eb5cfe34e835f/Capricorn/Drawing/EPF.cs)
