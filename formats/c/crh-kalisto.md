---
id: crh-kalisto
name: "CRH film (Dark Earth, Nightmare Creatures)"
also_known_as: []
kinds: ["video"]
extensions: ["crh"]
mime_types: []
platforms: ["Windows", "PlayStation"]
developers: ["Kalisto Entertainment"]
first_released: "<=1997"
date_basis: "sourced limit: the year of both games"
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

# CRH film (Dark Earth, Nightmare Creatures)

Films with 32,768 colours from the games Dark Earth and Nightmare Creatures (both 1997). A picture is stored as three planes of 5-bit values. Two of them are predicted from the third with a straight line for each tile.

## How to recognise it

The first number is 1. There is no other signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures. It has a setting for each game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/crh.rs`

## Samples

- [Nightmare Creatures](https://archive.org/details/nightmarecreatures-1997): `CRH/GO.CRH` of 14 October 1997, 4 MB (not opened)

## Original software

- [Nightmare Creatures](https://archive.org/details/nightmarecreatures-1997), Kalisto, 1997, for Windows
- [Nightmare Creatures, European, Dutch and American discs](https://archive.org/details/nightmarecreatures-pc-redump), 1997, for Windows
- [Dark Earth](https://archive.org/details/dark-earth-win-en-iso-version), Kalisto, two discs in English, for Windows
- [Dark Earth, Italian edition](https://archive.org/details/darkearthita), October 1997, two discs

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1 |
| 2 | 4 | samples in a second |
| 6 | 4 | a size |
| 10 | 6 | unknown |
| 16 | 2 | sound channels |
| 18 | 4 | unknown |
| 22 | 4 | bytes of sound in a second |
| 26 | 2 | bits of a sample |
| 28 | 22 | unknown |
| 50 | 2 | number of frames |
| 52 | 2 | frames in a second |

The width is 320. The height is 200 in Dark Earth and 240 in Nightmare Creatures. From 54 on, sound and picture come in turn, sound first.

**Sound:** samples in a second × channels / frames in a second + 2 bytes. It starts with one sample of 16 bits for each channel. Every other sample is one byte with sign, d, for left and right in turn. If d is odd, (d − 1) / 2 × 16 is added to the last sample of the channel, if it is even, d / 2 × 512.

**Picture:**

1. size of all that follows (4 bytes)
2. sizes of the three planes (4 bytes each)
3. the packed planes
4. size of the tile data (4 bytes)
5. the tile data

**Planes.** A plane has 320 × height values of 5 bits. Two rows of the picture are mixed: first the left pixel of the upper row, then the one below it, then the next pixel of the upper row and so on. Bits are read from the lowest of a byte up:

| Bits | Meaning |
|---|---|
| 0, then 5 bits, then 8 bits | a value and how many times it comes |
| 1, then 1 bit p, then a place, then 8 bits | copy. The place counts from the start of the plane and has 16 bits in Dark Earth and 17 in Nightmare Creatures. The 8 bits are the length. With p = 1 it is taken from the same plane of the frame before, with 0 from this one |

**Tile data.** It gives the size of the tiles and a line for each. Bytes are read from the lowest bit up, but the numbers of 4 and 8 bits have their **highest** bit first. Width and height of a tile have 8 bits each. Then for each tile, from left to right and from top to bottom:

| Bits | Meaning |
|---|---|
| 2 | order of the colours, 0 to 2, here with the lowest bit first |
| 4 | slope A |
| 4 | slope B |
| 4 | start A |
| 4 | start B |

With the values p1, p2 and p3 of the three planes, the pixel is made of

- a = p1 + (p3 × 4 × slope B) / 32 + 2 × start B − 16
- b = p2 + (p3 × 4 × slope A) / 32 + 2 × start A − 16
- c = p3

The divisions drop the rest. a and b are cut to 0 to 31. The order 0 means red = a, green = b, blue = c; 1 means red = c, green = a, blue = b; 2 means red = b, green = c, blue = a.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Dates: <https://en.wikipedia.org/wiki/Dark_Earth_(video_game)>, <https://en.wikipedia.org/wiki/Nightmare_Creatures>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
