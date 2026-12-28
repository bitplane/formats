---
id: spectrum-holobyte-fvf
name: "FVF film (Spectrum Holobyte)"
also_known_as: []
kinds: ["video"]
extensions: ["fvf"]
mime_types: []
platforms: ["DOS"]
developers: ["Spectrum HoloByte"]
first_released: "<=1994"
date_basis: "sourced limit: the dates of the films in Falcon Gold"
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

# FVF film (Spectrum Holobyte)

Films in true colour with sound from games of Spectrum Holobyte, such as Star Trek: The Next Generation – A Final Unity and Falcon Gold. Frames are packed with fractals: a square is described as a smaller, darker or lighter copy of another part of the picture.

## How to recognise it

The file starts with the letters `FVF` and a space. The number at offset 16 is 0x800.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fvf.rs`

## Samples

- [Demo of A Final Unity](https://archive.org/details/StarTrekTheNextGenerationAFinalUnity_1020), 7 films in `STTNG-AFU.zip`, such as `WARPDEMO.FVF` (743,424 bytes)
- [Falcon Gold](https://archive.org/details/FALCONGOLD), `AOTK/CLIP0.FVF` to `CLIP4.FVF`

## Original software

- [Star Trek: The Next Generation – A Final Unity, demo](https://archive.org/details/StarTrekTheNextGenerationAFinalUnity_1020), DOS
- [Star Trek: The Next Generation – A Final Unity](https://archive.org/details/Star_Trek_-_The_Next_Generation_-_A_Final_Unity_1994_Spectrum_HoloByte_), DOS
- [Falcon Gold](https://archive.org/details/FALCONGOLD), DOS, 1994

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FVF ` |
| 4 | 12 | unknown |
| 16 | 4 | offset of the first group of frames, 0x800 |
| 20 | 4 | offset of the last group |
| 24 | 4 | offset of the picture header |
| 28 | 4 | offset of the sound header |

Picture header, 2 bytes each: size, number of planes, bits, width (320), height (200). Sound header, 2 bytes each: size, packing (1 for none), channels (1), bits (8), samples in a second (8,000 to 22,050).

**Group of frames:** unknown (2), number of frames (2), size of the group before (4), size of this group (4), size of the next group (4), then the frames. The sizes include these 16 bytes.

**Frame.** The offsets in it count from its start:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of this header, 24 |
| 2 | 4 | size of the frame |
| 6 | 4 | offset of the picture |
| 10 | 4 | offset of a palette, not used by the reader |
| 14 | 4 | offset of the sound, 0 if there is none |
| 18 | 6 | unknown |

The sound is its size (4) and samples without sign. 15 frames are shown in a second.

**Planes.** The reader keeps the green of the 320 × 200 pixels in one plane. A second plane has 320 bytes in a row too: the left half is red, the right half is blue, each 160 × 100. One red and one blue value serve for 2 × 2 pixels. At the start all bytes are 0xAB. There are two sets of these planes, the old one and the new one.

**Blocks.** 6,000 blocks of 4 × 4 bytes: 4,000 for green, then 1,000 for red, then 1,000 for blue. They don't go row by row but in groups:

- Green: groups of 16 × 16 pixels from left to right, 12 rows of them. The blocks of a group have this order:

| | | | |
|---|---|---|---|
| 0 | 1 | 4 | 5 |
| 2 | 3 | 6 | 7 |
| 8 | 9 | 12 | 13 |
| 10 | 11 | 14 | 15 |

  The last 8 rows of pixels have groups of 16 × 8 with the upper half of this order.
- Red and blue: groups of 16 × 8 bytes with the upper half of this order, 12 rows of them. The last 4 rows of bytes go simply from left to right.

**Picture data:** 4 unknown bytes, flags (2), and from offset 6 on the packed data.

| Flag | Meaning |
|---|---|
| 0x01 | unpack the same data 16 times, each time with the result as it then stands |
| 0x04 | after each unpacking the old and the new planes change places. The result is shown and becomes the source for the next frames |
| 0x08 | the picture stays as it was, there is nothing to unpack |

Without flag 4 the new planes are shown, but the old ones stay the source.

The packed data is read as bits, lowest bit first. First 16 bits with the number of moves, at most 16, and that many moves of 16 bits with sign. Then, until all blocks are done, 3 bits:

| Code | What follows | Meaning |
|---|---|---|
| 0–3 | brightness (7), source (14) | fractal block, see below. 0 plain, 1 left and right changed, 2 top and bottom changed, 3 both |
| 4 | n (5) | n + 1 blocks are the same as in the old planes |
| 5 | flag (1), number of a move (4), and n (8) if the flag is 1 | one block, or n + 2 blocks if the flag is 1, are copied from the old planes. The place is that of the block itself + the move, counted in bytes with 320 to a row |
| 6 | go on to the next full byte, then 16 bytes | plain block, row by row |
| 7 | 4 bits | more codes, see below |

After code 7:

| Code | What follows | Meaning |
|---|---|---|
| 0–7 | go on to the next full byte, brightness (7), flag (1), source (14), number of a block (2) | fractal block of 8 × 8 bytes, which takes the place of 4 blocks |
| 12 | flag (1), n (8 bits if the flag is 0, otherwise 16) | n + 33 blocks (flag 0) or n + 289 blocks (flag 1) are the same as in the old planes |
| 15 | go on to the next full byte, place (16), 4 bytes | 2 × 2 bytes are set directly. The place is the offset in the present plane. This isn't counted as a block |

**Fractal block.** The source is a place in the same old plane: x = 2 × (source mod 160), y = 2 × (source div 160). It is below 16,000. For a block of 4 × 4, an area of 8 × 8 bytes is used, and of it only every second byte in every second row, beginning with the first. For a block of 8 × 8 it is an area of 16 × 16. Each value v becomes

(brightness − 64) × 4 + ((v × 3 + 2) >> 2), kept between 0 and 255.

For the 8 × 8 blocks, with column x and row y in the new block from 0 to 7, the value comes from this column and row of the area:

| Code | Column | Row |
|---|---|---|
| 0 | 2x | 2y |
| 1 | 14 − 2x | 2y |
| 2 | 2x | 14 − 2y |
| 3 | 14 − 2x | 14 − 2y |
| 4 | 2y | 2x |
| 5 | 14 − 2y | 2x |
| 6 | 2y | 14 − 2x |
| 7 | 14 − 2y | 14 − 2x |

If the flag of an 8 × 8 block is 1, one of its four blocks, given by the number of a block, is then replaced. Another 3-bit code follows, 0 to 6 as in the first table, with two differences: 4 first goes on to the next full byte, has no number and copies one block, and the flag of 5 has to be 0.

## Open questions and notes

- The reader also keeps a state for each block, only to skip work for blocks that haven't changed. It isn't needed to unpack a frame.

## Sources

- Date: `AOTK/CLIP0.FVF` of 8 May 1994 on the [CD of Falcon Gold](https://archive.org/details/FALCONGOLD)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
