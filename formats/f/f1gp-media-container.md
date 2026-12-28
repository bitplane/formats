---
id: f1gp-media-container
name: "Formula One Grand Prix pictures (f1pcanim)"
also_known_as: ["F1GP media container", "World Circuit pictures"]
kinds: ["raster", "animation", "document, catalogue or container"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["MicroProse"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the DOS version of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# Formula One Grand Prix pictures (f1pcanim)

The pictures of the DOS version of the racing game Formula One Grand Prix, sold in the United States as World Circuit. One file holds palettes, full-screen pictures, small pictures and frames of animations, all with 256 colours. The game has nine: `BACKDROP`, `CHAMP`, `CRASH1` to `CRASH3`, `FLAGS`, `HELMETS`, `TRACKPIX` and `TROPHY`, all ending in `.DAT`.

## How to recognise it

The first eight bytes are `f1pcanim`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [CF-Evolution](https://github.com/CyberArchitect777/cf-evolution) (Java, open source) | editor for the game; saves pictures as PNG and puts them back. It reads full screens and small pictures |
| [ArgData](https://github.com/codemeyer/ArgData) (C#, open source) | library; reads the container, the palettes and the small pictures, and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArgDocs: F1GP Media Container Files](https://www.argtools.com/argdocs/file-formats/media-containers/): the container, palettes and small pictures, with a list of what each file holds
- CF-Evolution, [`MediaContainer.java`](https://github.com/CyberArchitect777/cf-evolution/blob/5ad2e81f90a9c2979dcef377abd6913231e7e16e/src/cfevolution/data/gamefiles/MediaContainer.java): also packs and unpacks the full screens
- [F1GP internals, "Menus and files"](https://github.com/0x4D44/0x4d44.github.io/blob/a8779e719054ec74664ca3dd14f9f0f788c31448/f1gp-internals/07-menus-files.html): all four kinds, worked out from the game's program for a new version of it. Some changes in this repository are marked as made with an AI program, so check it against the others

## Samples

The full game, linked first below, has the files in its folder `MPS/GPRIX`, for example `BACKDROP.DAT` (539,821 bytes), `CHAMP.DAT` (298,132 bytes), `CRASH1.DAT` (325,608 bytes) and `HELMETS.DAT` (53,703 bytes).

## Original software

- [World Circuit](https://archive.org/details/msdos_World_Circuit_1992): 1992, the American name of the game, for DOS
- [World Circuit, disk images](https://archive.org/details/000729-WorldCircuitTheGrandPrixRaceSimulation): 1992
- [World Circuit, demo](https://archive.org/details/WorldCircuit_1020): 1992

None of them was opened for this page.

## Related formats

- [F1GP backdrop](../f/f1gp-backdrop.md): backdrops of the Amiga version, a different format

## Technical specification

Numbers have their low byte first. After the signature come the number of parts (2 bytes) and an entry of 14 bytes for each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind |
| 2 | 4 | place in the file |
| 6 | 4 | size |
| 10 | 2 | width |
| 12 | 2 | height |

| Kind | Holds |
|---|---|
| 1768 | a frame of an animation, 320 × 200, byte runs |
| 1769 | a full screen of 320 × 200, 12-bit codes |
| 1774 | a small picture, byte runs |
| 1776 | a palette; width 256 and height 0 |

Pixels are one byte each, row by row from the top left.

**Palette.** 768 bytes: red, green and blue of 256 colours, each from 0 to 63. In `BACKDROP.DAT` and `TRACKPIX.DAT` a palette stands before the picture it belongs to.

**Byte runs.** If a byte is below 128, that number + 1 plain bytes follow. Above 128, the next byte is repeated 257 − n times. 128 isn't used by the game's files.

**Animation.** A frame of kind 1768 isn't a picture. After unpacking, each byte is combined by exclusive or with the pixel already on the screen. An animation starts with a full screen of kind 1769 and goes on with such frames.

**12-bit codes.** This is a kind of LZW. Two codes take three bytes: the first is byte 0 and, as its upper bits, the low half of byte 1; the second is byte 2 and, as its upper bits, the high half of byte 1.

- A code below 256 is one pixel.
- A code from 256 on is entry (code − 256) of a table with 3,840 entries.
- After each code a new entry is made: the pixels of this code and the first pixel of the next one. The first entry has number 0. When the table is full, it starts again at entry 0 and overwrites.
- No code clears the table or ends the data. The picture ends at 64,000 pixels.

An entry can be kept as a place in the unpacked picture and a length. The copy has to go byte by byte, as an entry may reach into the pixels it is just making.

## Open questions and notes

- ArgDocs says that kinds 1768 and 1769 aren't understood yet. The other two sources describe them.
- The parts follow one another without gaps in the game's files.

## Sources

- Date: <https://en.wikipedia.org/wiki/Formula_One_Grand_Prix_(video_game)>
- [`MediaContainerFiles.cs`](https://github.com/codemeyer/ArgData/blob/7b81cdcefb0328587b0f3a823f46223792c0b051/Source/ArgData/MediaContainerFiles.cs)
- [`ImageRunParser.cs`](https://github.com/codemeyer/ArgData/blob/7b81cdcefb0328587b0f3a823f46223792c0b051/Source/ArgData/Internals/ImageRunParser.cs)
- [ArgDocs: F1GP Media Container Files](https://www.argtools.com/argdocs/file-formats/media-containers/)
- [`MediaContainer.java`](https://github.com/CyberArchitect777/cf-evolution/blob/5ad2e81f90a9c2979dcef377abd6913231e7e16e/src/cfevolution/data/gamefiles/MediaContainer.java)
- [F1GP internals, "Menus and files"](https://github.com/0x4D44/0x4d44.github.io/blob/a8779e719054ec74664ca3dd14f9f0f788c31448/f1gp-internals/07-menus-files.html)
