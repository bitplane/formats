---
id: zork-pmv
name: "Zork PMV film"
also_known_as: ["PMV"]
kinds: ["video"]
extensions: ["pmv"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["Activision"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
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

# Zork PMV film

Films of Return to Zork (1993) by Activision, in 256 colours with sound. Each frame is cut into blocks of 4 × 4 pixels, coded as in the still pictures of the [MADE engine](../m/made-engine-graphics.md).

## How to recognise it

The file starts with `MOVE`; `MHED` follows at 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the films in the game |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MultimediaWiki: Zork PMV](https://wiki.multimedia.cx/index.php/Zork_PMV): the parts of the file, the blocks, the packing of the sound
- ScummVM: [`pmvplayer.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/made/pmvplayer.cpp) and [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/made/graphics.cpp)
- ScummVM, [`sound.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/made/sound.cpp): the packing of the sound
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/pmv.rs`: a second reader

## Samples

None recorded yet.

## Original software

Return to Zork (1993), on CD-ROM.

## Related formats

- [MADE engine graphics](../m/made-engine-graphics.md)

## Technical specification

All numbers are little-endian. The file is made of parts: a mark of 4 bytes, a 32-bit size, then the data. `MOVE` is around everything, `MHED` is the header, and there is one `MFRM` for each frame.

### Header (`MHED`)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | see the notes |
| 2 | 4 | 0 |
| 6 | 4 | number of frames |
| 10 | 2 | a mark for slow computers, says ScummVM |
| 12 | 2 | samples of sound per second, 11,127 or 22,254 |
| 14 | 2 | frames per second |
| 16 | 2 | number of streams |
| 18 | 40 | 20 numbers, not explained |
| 58 | 768 | palette: red, green, blue for each colour |

### Frame (`MFRM`)

Places are counted from the mark `MFRM`; 0 means the frame has no such part.

| Offset in data | Size | Meaning |
|---|---|---|
| 0 | 8 | not explained |
| 8 | 4 | place of the sound |
| 12 | 4 | place of the picture |
| 16 | 4 | place of the palette |

### Picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size |
| 4 | 4 | not explained |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 + 2 | place of the commands, counted from the start of the picture, and 1 if packed |
| 16 | 2 + 2 | the same for the pixels |
| 20 | 2 + 2 | the same for the masks |
| 24 | 2 | bytes of commands for a row of blocks |

The picture is cut into blocks of 4×4 pixels, from the left and from the top. Commands are 16-bit numbers with 2 bits for each block, lowest bits first; each row of blocks starts a new number:

| Command | Block |
|---|---|
| 0 | 1 colour |
| 1 | 2 colours, and 1 bit for each pixel from the masks |
| 2 | 4 colours, and 2 bits for each pixel |
| 3 | stays as it was |

In a block the pixels go row by row from the top left. The masks start with the lowest bit, 16 bits in 2 bytes or 32 bits in 4 bytes, and give the place of the colour among those just read.

**Packing:** each of the three parts is unpacked as a whole. It ends where the next one starts, and the masks end 4 bytes and the size after the start of the picture. A byte n below 128 means that n + 1 plain bytes follow. Otherwise the next byte is repeated 257 − n times.

### Sound

The place from the head of the frame less 8 is counted from the start of its data, as for the picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0 |
| 4 | 2 | samples n in a piece |
| 6 | 2 | number of pieces |

Each piece starts with a byte. Its highest 2 bits say how many samples are stored: 0 all n, 1 half of them, 2 a quarter. The low 4 bits are the kind. Samples have 8 bits without a sign, one channel.

| Kind | Data |
|---|---|
| 0 | none; all samples are 128 |
| 1 | none; the samples of the last piece once more |
| 2 | 2 differences of 1 byte, then 1 bit for each sample |
| 3 | 4 differences, then 2 bits for each sample |
| 4 | 16 differences, then 4 bits for each sample |
| 5 | the samples themselves |

A difference d means 2 × d − 128. The bits choose one of them, the lowest bits of a byte first, and it is added to the last sample. The last sample of a piece goes on into the next one. At the start it is 128.

If only a half or a quarter is stored, the other samples are made as means of their neighbours. ScummVM puts each stored sample first and the means after it, the Rust tool puts the means in front of it. The sum of sample and difference is limited, by ScummVM to 1–255 and by the tool to 0–255.

### Palette

`PALT` and a 32-bit size, then groups: number of colours minus 1, first colour, and red, green, blue for each. Two bytes of 255 end the list.

## Open questions and notes

- The two sources differ on the header. MultimediaWiki calls the first number the milliseconds between frames; ScummVM says it is always 98 plus the number of streams, and takes the speed from offset 14.
- After a piece of which only a half or a quarter is stored, NihAV Game Tool goes on from a sample in the middle of the finished piece, ScummVM from the last stored one. The first looks like a slip.

## Sources

- [`sound.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/made/sound.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- <https://en.wikipedia.org/wiki/Return_to_Zork>
- [MultimediaWiki: Zork PMV](https://wiki.multimedia.cx/index.php/Zork_PMV)
- [`pmvplayer.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/made/pmvplayer.cpp)
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/made/graphics.cpp)
