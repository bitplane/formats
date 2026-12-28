---
id: nintendo-ds-std-picture
name: "Nintendo DS picture with the mark STD"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: []
first_released: "<=2011"
date_basis: "sourced limit: the game came out on 5 August 2011, [Wikipedia](https://en.wikipedia.org/wiki/Pok%C3%A9mon_Trading_Card_Game)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["extension", "developer", "date", "samples", "specification"]
---

# Nintendo DS picture with the mark STD

A picture made of tiles, with palette, map and tiles in one file. It comes from a Nintendo DS game that the only source names by its code, `TBWJ`.

## How to recognise it

The first four bytes are `STD` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/Games/PCT.cs) (Windows, C#) | shows it. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Tinke: [`PCT.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/Games/PCT.cs), a reader with few comments

## Samples

None recorded yet.

## Original software

The code `TBWJ` is Pokémon Card Game: Asobikata DS, Japan, by [a list of game codes](https://github.com/izzy2lost/ds-covers/blob/6d5cb8cc38d289a7ba4f0333fe2588405a41d79a/titles/EN.txt).

- [Nintendo DS (Japan) P](https://archive.org/details/nintendo-ds-japan-p), a collection of cartridge images: `Pokemon Card Game - Asobikata DS (Japan).zip` (12,758,186 bytes), and two demos of the game in the folder `Demos`

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds A3I5 and A5I3

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `STD ` |
| 4 | 4 | not known |
| 8 | 2 | kind of pixels: 0 with 4 bits, 1 with 8 bits, 2 A3I5, 3 A5I3 |
| 10 | 6 | not known |
| 16 | 2 | not known |
| 18 | 2 | number of colours |
| 20 | 2 each | colours, 5 bits each, red lowest |
| then | 2 | width of a tile, divided by 8 |
| | 2 | height of a tile, divided by 8 |
| | 2 | width of the picture in tiles |
| | 2 | height of the picture in tiles |
| | 4 | not known |
| | 4 each | map: the low 24 bits say where the tile starts, counted in units of 64 pixels. The highest 4 bits are the palette |
| | rest | tiles, one after another |

A3I5 and A5I3 have 1 byte for each pixel: the colour number in the low bits, and 3 or 5 bits for how opaque the pixel is above it.

## Open questions and notes

- The reader shows a warning if width and height of the tiles differ, so such files may not be read well.
- Still to find: meaning of the unknown fields

## Sources

- Name of the game: [a list of game codes](https://github.com/izzy2lost/ds-covers/blob/6d5cb8cc38d289a7ba4f0333fe2588405a41d79a/titles/EN.txt)
- [`PCT.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/Games/PCT.cs)
- Date: [Wikipedia: Pokémon Trading Card Game](https://en.wikipedia.org/wiki/Pok%C3%A9mon_Trading_Card_Game)
