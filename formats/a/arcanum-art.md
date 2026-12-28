---
id: arcanum-art
name: "Arcanum ART sprite"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["art"]
mime_types: []
platforms: ["Windows"]
developers: ["Troika Games"]
first_released: "2001"
date_basis: "sourced: the game came out in August 2001"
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

# Arcanum ART sprite

The sprites of the role-playing game Arcanum: Of Steamworks and Magick Obscura. A file has up to four palettes and one or eight directions of view, each with the same number of frames.

## How to recognise it

There is no signature. The third number is 8, the bits of a pixel.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ArtConverter](https://github.com/AxelStrem/ArtConverter) (Windows) | converts to BMP and back |
| [Arcanum Community Edition](https://github.com/alexbatalov/arcanum-ce) | a rebuilt engine for the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Arcanum Community Edition, [`art.c`](https://github.com/alexbatalov/arcanum-ce/blob/a7ff41b300ef712f0e7d088183a3d08957110cdd/first_party/tig/src/art.c)
- ArtConverter, [`artconverter.cpp`](https://github.com/AxelStrem/ArtConverter/blob/0a7572480066c7d15a88cf51c075c250b9e49ee6/artconverter.cpp): a second reader that agrees

## Samples

None recorded yet.

## Original software

- [Arcanum, beta for the press](https://archive.org/details/arcanum-beta), Troika Games, October 2000, Windows, disc image
- [Arcanum](https://archive.org/details/Nova_ArcanumRerelease2006_EUR), Windows, European edition of 2006, disc images
- [Arcanum on Steam](https://store.steampowered.com/app/500810/)

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | flags. If bit 0 is set there is one direction, if not there are eight |
| 0x04 | 4 | frames in a second |
| 0x08 | 4 | bits per pixel, 8 |
| 0x0C | 16 | four numbers. Each that isn't 0 means that a palette follows |
| 0x1C | 4 | frame at which the action happens, such as a blow |
| 0x20 | 4 | frames in one direction |
| 0x24 | 96 | three tables of 8 numbers, which aren't needed to read the file |

After the 132 bytes come the palettes, 256 colours of blue, green, red and an unused byte. Then follow the headers of all frames, one direction after the other:

| Offset | Meaning |
|---|---|
| 0x00 | width |
| 0x04 | height |
| 0x08 | size of the data |
| 0x0C | x and y of the fixed point |
| 0x14 | x and y of a shift |

Then comes the data of all frames in the same order. If the size is width × height, there is one byte for each pixel. If it is smaller, the pixels are packed: in a byte with the top bit set, the lower 7 bits say how many pixels follow. If the top bit isn't set, they say how many times the next byte is repeated. The top row comes first.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, "Arcanum: Of Steamworks and Magick Obscura"](https://en.wikipedia.org/wiki/Arcanum:_Of_Steamworks_and_Magick_Obscura)
- [`art.c`](https://github.com/alexbatalov/arcanum-ce/blob/a7ff41b300ef712f0e7d088183a3d08957110cdd/first_party/tig/src/art.c)
- [`artconverter.cpp`](https://github.com/AxelStrem/ArtConverter/blob/0a7572480066c7d15a88cf51c075c250b9e49ee6/artconverter.cpp)
