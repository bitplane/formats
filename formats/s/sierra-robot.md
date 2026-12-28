---
id: sierra-robot
name: "Robot animation (Sierra SCI32)"
also_known_as: ["RBT", "SCI Robot", "Sierra robot format"]
kinds: ["animation"]
extensions: ["rbt"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Sierra On-Line"]
first_released: "<=1994"
date_basis: "sourced limit: the year of a game that uses it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Robot animation (Sierra SCI32)

Films and large moving figures of Sierra's later games: King's Quest VII, Phantasmagoria, Police Quest: SWAT, Lighthouse and RAMA. Each frame is a set of up to ten pictures with a place of their own and is stored whole. The game draws them over its own background. Sound goes along with the frames.

## How to recognise it

The file starts with the bytes 16 00, followed by `SOL` and a 0. The tool also accepts 3D as the first byte. The version stands at offset 6.

## Versions and variants

| Version | Games |
|---|---|
| 4 | demo of Police Quest: SWAT |
| 5 | King's Quest VII (DOS), Phantasmagoria, Police Quest: SWAT, Lighthouse |
| 6 | RAMA |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays versions 5 and 6 in the games |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts versions 4 to 6. It uses only every other sample of the sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`robot_decoder.h`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/video/robot_decoder.h): a long description of the format, and [`robot_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/video/robot_decoder.cpp): a reader
- ScummVM, [`decompressor.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/resource/decompressor.cpp): the packing LZS
- ScummVM, [`palette32.h`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/graphics/palette32.h): layout of the palette
- ScummVM, [`sol.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/sound/decoders/sol.cpp): the sound
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/rbt.rs` and `src/input/util/lzs.rs`: a reader

## Samples

- `90.RBT`, `91.RBT`, `161.RBT` and others in the folder `ROBOT` of `PHANTAS2.ISO` in [Phantasmagoria](https://archive.org/details/phantasmagoria-1995-sierra-online-ms-dos-cd-rom), dated July 1995

## Original software

- [Phantasmagoria](https://archive.org/details/phantasmagoria-1995-sierra-online-ms-dos-cd-rom), DOS, 1995: all seven discs
- [King's Quest VII, demo](https://archive.org/details/Princeless_Bride_demo), Windows, 1994. Whether the demo has films in this format was not checked

## Related formats

- [Sierra SCI font](../s/sci-font.md) and [Sierra SEQ film](../s/sierra-seq.md) belong to other games of the same maker.

## Technical specification

Numbers have the low byte first on the PC. Files for the Macintosh can have the high byte first. ScummVM takes the version at offset 6 for this: if it is between 1 and 255 when read with the high byte first, all numbers are stored that way.

**Head:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0x16 |
| 2 | 4 | `SOL`, 0 |
| 6 | 2 | version |
| 8 | 2 | size of a sound block with its head of 8 bytes |
| 10 | 2 | not 0: the first sound is silence, see below |
| 12 | 2 | unused |
| 14 | 2 | number of frames n |
| 16 | 2 | size of the palette |
| 18 | 2 | room for the first sound |
| 20 | 2 | width; 0 means the screen of the game |
| 22 | 2 | height; 0 means the screen of the game |
| 24 | 1 | not 0: with palette |
| 25 | 1 | not 0: with sound |
| 26 | 2 | unused |
| 28 | 2 | frames in a second |
| 30 | 2 | whether the places are used without conversion |
| 32 | 2 | how many frames can be left out without a gap in the sound |
| 34 | 2 | largest number of pictures in a frame |
| 36 | 16 | largest sizes of the first four pictures, 4 bytes each |
| 52 | 8 | unused |

Then follow:

1. the first sound, as much as offset 18 says
2. the palette, as much as offset 16 says, even if the byte at 24 is 0
3. n sizes of the pictures of each frame: 2 bytes each, 4 in version 6
4. n sizes of the whole frames, pictures and sound: 2 bytes each, 4 in version 6
5. 256 times of cues (4 bytes each) and 256 values of cues (2 bytes each), signals for the game
6. at the next multiple of 2048 the frames, one after another without gaps

**Palette:** first colour at 25 (2 bytes), number of colours at 29 (2 bytes). If the byte at 32 is 1, the colours follow from 37 on as red, green, blue. If it is 0, each colour has a byte in front that tells whether it is used. The values go up to 255.

**Frame:** number of pictures (2 bytes, up to 10), then the pictures, then the sound.

**Picture,** a head of 22 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | unused |
| 1 | 1 | stored rows in percent, 100 for all |
| 2 | 2 | width |
| 4 | 2 | height as shown |
| 6 | 4 | unused |
| 10 | 2 | left column |
| 12 | 2 | top row |
| 14 | 2 | size of the data after this head |
| 16 | 2 | number of pieces |
| 18 | 4 | unused |

The data are pieces, each with its packed size (4 bytes), unpacked size (4 bytes) and packing (2 bytes): 0 LZS, 2 none. Put together they are the pixels, row by row from the top. In version 4 there are no pieces; the data are one LZS stream. The colour 255 is the background.

If offset 1 isn't 100, only height × percent / 100 rows are stored (rounded down). ScummVM spreads them with whole numbers: a rest starts with 0. For each stored row the height is added to it; the row is drawn rest / stored rows times, and what remains of the division is the new rest. The Rust tool adds the percentage for each drawn row and goes on to the next stored row whenever 100 is reached. So single rows can be repeated in another place.

**LZS.** Bits are read from the highest of a byte down.

- 0: a plain byte (8 bits)
- 1 1: a copy with a distance of 7 bits. The distance 0 is the end of the data
- 1 0: a copy with a distance of 11 bits

After the distance comes the length:

| Bits | Length |
|---|---|
| 00, 01, 10 | 2, 3, 4 |
| 11 00, 11 01, 11 10 | 5, 6, 7 |
| 11 11, then groups of 4 bits | 8 + the sum of the groups. After a group 1111 another one follows |

The distance 1 means the last byte. A copy can go on into the bytes that it has just written.

**Sound.** A block has the place in the whole sound (4 bytes), its size without these 8 bytes (4 bytes), 8 bytes that only set the state, and the packed samples. Each byte is one sample of 16 bits: the low 7 bits choose a step from the table, the highest bit says that it is taken away and not added. Each block starts with the value 0.

| Number | Step |
|---|---|
| 0, 1 | 0, 8 |
| 2 to 32 | 16 to 496, in steps of 16 |
| 33 to 96 | 512 to 1016, in steps of 8 |
| 97 to 113 | 1024 to 2048, in steps of 64 |
| 114 to 121 | 2304 to 4096, in steps of 256 |
| 122 to 125 | 5120, 6144, 7168, 8192 |
| 126, 127 | 12288, 16384 |

The whole sound has 22,050 samples in a second and one channel. A block holds only the even or the odd samples: if its place is divisible by 2, they are the even ones. Two blocks overlap in time. The missing samples can be made up from the two neighbours.

The first sound has a head of 14 bytes: its whole size (4), the packing (2, always 0), size of the even samples (4), size of the odd ones (4). Both parts follow, each packed in the same way from the value 0 on. If offset 18 is 0 and offset 10 isn't, both parts are silent and count as 19,922 and 21,024 bytes.

## Open questions and notes

- The description in ScummVM's header file gives the head of a picture 18 bytes and the number of pictures 3. ScummVM's own code and the Rust tool both use 22 and 2.
- If a picture in version 6 is larger than 65,535 bytes, its size at offset 14 doesn't fit. The Rust tool then takes the missing part from the size of the frame, if there is only one picture. ScummVM only uses the sizes of the pieces.

## Sources

- Date: <https://en.wikipedia.org/wiki/King's_Quest_VII>
- [`robot_decoder.h`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/video/robot_decoder.h)
- [`robot_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/video/robot_decoder.cpp)
- [`decompressor.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/resource/decompressor.cpp)
- [`palette32.h`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/graphics/palette32.h)
- [`sol.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/sound/decoders/sol.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
