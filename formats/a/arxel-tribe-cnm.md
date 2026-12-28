---
id: arxel-tribe-cnm
name: "CNM and CI2 film (Arxel Tribe)"
also_known_as: ["CNM UNR"]
kinds: ["video"]
extensions: ["cnm", "ci2"]
mime_types: []
platforms: ["Windows"]
developers: ["Arxel Tribe"]
first_released: "<=1998"
date_basis: "sourced limit: the year of Ring"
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

# CNM and CI2 film (Arxel Tribe)

Films in 24-bit colours from adventure games of Arxel Tribe such as Ring: The Legend of the Nibelungen (1998), Casanova and Faust. The picture is made of tiny tiles of 4 × 1 pixels from a list. The older kind has a list for each frame, the newer kind (CI2) can use a list for many frames.

## How to recognise it

The file starts with the letters `CNM UNR` and a byte 0. Both kinds have the same start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/cnm.rs` and `src/input/decoders/ci2.rs`

## Samples

- [The Final Cut](https://archive.org/details/alfred-hitchcock-the-final-cut-disc-1), disc 1: CI2 films in `data/01/PLA`, such as `A01_BIR_E01.CI2` of August 2001 (not opened)

## Original software

- [Ring: The Legend of the Nibelungen](https://archive.org/details/ringusa), four discs, for Windows
- [Faust: The Seven Games of the Soul](https://archive.org/details/faust-the-seven-games-of-the-soul), for Windows
- [Casanova](https://archive.org/details/casanovacd2_20200301), two discs, in Italian
- [Ring II: Twilight of the Gods](https://archive.org/details/ring-ii-twilight-of-the-gods-usa), 2003, the Canadian edition
- [Alfred Hitchcock: The Final Cut](https://archive.org/details/alfred-hitchcock-the-final-cut-disc-1), files of 2001, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `CNM UNR`, 0 |
| 0x08 | 4 | number of frames |
| 0x0C | 4 | frames in a second × 100 |
| 0x10 | 1 | unknown |
| 0x11 | 4 | width |
| 0x15 | 4 | height |
| 0x19 | 1 | unknown |
| 0x1A | 1 | not 0: only every second row is stored |
| 0x1B | 1 | number of sound tracks, 0 or 1 |
| 0x1C | 4 | number of pictures |
| 0x20 | 4 | number of sound parts |
| 0x24 | 156 | unknown |

At 0xC0 follow, only if there is sound, 16 bytes: channels − 1 (1 byte), bits of a sample (1), samples in a second (2), unknown (12). Then 4 bytes for each picture and 4 bytes for each sound part, which the reader skips. After that come the parts, each with a byte for its kind:

| Kind | Part |
|---|---|
| 0x41, 0x42, 0x5A | sound: size (4 bytes) and samples, 8 bits without or 16 bits with a sign. CI2 only knows 0x5A |
| 0x53 | picture. In CI2 also 0x55 |
| 0x54 | list of tiles, only in CI2 |

**Head of a picture** (47 bytes):

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | size of the data after the head |
| 0x04 | 4 | in CNM: offset of the tiles, counted from the end of the head |
| 0x08 | 2 | number of tiles |
| 0x0A | 2 | size of the tiles, see below |
| 0x0C | 4 | width |
| 0x10 | 4 | height |
| 0x14 | 27 | unknown |

In all pictures the **bottom row comes first**. A pixel of a tile has 4 bytes: blue, green, red and a byte that isn't used.

**CNM picture.** Only every second row is stored, and each is shown twice. If the size of the tiles is 2, a tile has 2 × 1 pixels, otherwise 4 × 1.

With the sizes 2 and 4 the tiles are packed. The first one is stored as it is. For every other tile, 3 bits + 1 give a number of bits n, up to 7. Then for each of its bytes come n bits, and if they aren't 0 a sign bit, 1 for minus. The number is added to the same byte of the tile before. With any other size the tiles are plain, and the size is the number of bytes of all tiles.

The places of the picture begin right after the head. Bits are read from the highest of a byte down, here and in the tiles:

| Bits | Tile |
|---|---|
| 0 and i bits | number of the tile. i is 10 with less than 1024 tiles, 11 with less than 2048, otherwise 12 |
| 1 1 | the same as in the row stored before (1 row up) |
| 1 0 1 and 2 bits | the tile at one of these places, counted in tiles (x, rows): (−1, 0), (−1, −1), (1, −1), (0, −2) |
| 1 0 0 and 4 bits | (−2, −3), (2, −3), (−1, −4), (1, −4), (−1, −2), (1, −2), (0, −3), (0, −4), (−2, 0), (−2, −1), (2, −1), (−2, −2), (2, −2), (−1, −3), (1, −3), (0, −5) |

Here "up" means towards the rows stored earlier.

**CI2 list of tiles:** size of the data (4 bytes), number of tiles (2), pixels of a tile (2; the reader only takes 4), and the data. The first tile is plain, 16 bytes. The others are packed with bits, the lowest of a byte first. For each of the four colour bytes, 3 bits n follow. 0 means that this colour is the same in all four pixels as in the tile before. With 7, four plain values of 8 bits follow. With 1 to 6, for each pixel come n bits and, if they aren't 0, a sign bit (1 for minus), to be added to the tile before.

**CI2 picture.** The head has the same size; if width and height are 0 there, nothing changes. The bits are read from the lowest up. The picture is divided into rows of tiles, bottom row first, or every second row if the flag in the file's head is set. Tiles come in groups of eight. For each group one bit: 1 means that all eight are the same as in the row stored before. With 0, each tile has:

| Bits | Tile |
|---|---|
| 1 | the same as the tile T in the row stored before |
| 0, then 2 bits 0, then i bits | number of the tile. i is the number of binary digits of the number of tiles |
| 0, then 2 bits 1, then 0 to 2 bits | one from a list of neighbours |
| 0, then 2 bits 2, then 4 bits d and a bit | T + d + 1, or T − d − 1 if the last bit is 1 |
| 0, then 2 bits 3, then 4 bits | one of the 16 tiles that are remembered for T |

- The list of neighbours is made of the left tile, the one below the left, the one below the right (both in the row stored before) and the one two rows before, in this order. Those that are equal to T or are in the list already are left out, and so are those outside the picture. In the first row there is no T to compare. With one entry no bit is read, with two 1 bit, with three or four 2 bits.
- For each tile T there is a ring of 16 places, all 0 at the start of a picture. After a tile was found through 2 bits 0, 1 or 2 (not in the first row), its number is written into the next place of the ring of T.
- Tile 0 isn't drawn: the pixels stay as they were in the last picture.

## Open questions and notes

- Films with a width that isn't a multiple of 32 exist in the game The Final Cut. There a group of eight tiles can go on in the next row. The tool doesn't read them.
- This rests on one tool. No search for a second reader was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ring:_The_Legend_of_the_Nibelungen>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
