---
id: westwood-vqa
name: "Westwood VQA"
also_known_as: ["Vector Quantized Animation", "WVQA"]
kinds: ["video", "animation"]
extensions: ["vqa"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Westwood Studios"]
first_released: "1994"
date_basis: "sourced limit: the year of the first game known to use it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["westwoodStudiosVQA"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Westwood VQA

Films between the missions of Westwood's games, such as Command & Conquer, Red Alert, Blade Runner and Tiberian Sun. A picture is a mosaic of small blocks that are taken from a table of blocks, the codebook.

## How to recognise it

The file begins with `FORM`, a size of four bytes, and `WVQAVQHD`.

## Versions and variants

| Version | What is different | Games named by MultimediaWiki |
|---|---|---|
| 1 | block numbers are divided by 8, blocks in one colour are marked in another way | The Legend of Kyrandia: Malcolm's Revenge |
| 2 | 256 colours | Command & Conquer, Red Alert, Sole Survivor, Lands of Lore: Guardians of Destiny |
| 3, "HiColor" | 15 bits for each pixel, and frames keep only what changed | Blade Runner, Tiberian Sun, Dune 2000, Lands of Lore III, Nox |

The older text on the same page puts Dune 2000 under version 2, and says that some files with version 2 are HiColor too.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vqavideo.c) | plays versions 1 to 3 with blocks of 4 × 2 or 4 × 4 pixels, HiColor too |
| [ScummVM](https://www.scummvm.org/) | plays the films of the games that it runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MultimediaWiki: VQA](https://wiki.multimedia.cx/index.php/VQA), with texts by Gordan Ugarkovic, Vladan Bato and Asatur V. Nazarian
- [FFmpeg: `vqavideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vqavideo.c), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Westwood WSA](../w/westwood-wsa.md): older animations by the same company
- [Westwood CPS](../w/westwood-cps.md): pictures, packed in the same way as Format80

## Technical specification

From the texts at MultimediaWiki; the block numbers were checked against FFmpeg. The names and sizes of chunks have the high byte first. Numbers inside them have the low byte first, except where noted.

**Chunks.** A name of four letters, a size of four bytes, then the data. If the data ends at an odd place, a zero byte follows. The last letter of many names tells the packing: `0` not packed, `Z` packed with Format80.

**`VQHD`**, 42 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version, 1 to 3 |
| 2 | 2 | flags: bit 0 has sound, bit 2 lies over another film |
| 4 | 2 | number of frames |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 1 | width of a block |
| 11 | 1 | height of a block |
| 12 | 1 | frames in a second |
| 13 | 1 | number of frames that share a codebook, and of parts that the next one is cut into |
| 14 | 2 | number of colours; 0 for HiColor |
| 16 | 2 | greatest number of blocks |
| 18 | 4 | x and y over the film below |
| 22 | 2 | size of the largest table of block numbers |
| 24 | 2 | sound samples in a second; 0 means 22,050 |
| 26 | 1 | sound channels; 0 means 1 |
| 27 | 1 | bits of a sample; 0 means 8 |
| 28 | 4 | not known |
| 32 | 2 | not known: 0 in old files, 4 in HiColor ones |
| 34 | 4 | size of the largest `CBFZ` |
| 38 | 4 | not known |

**`FINF`** has four bytes for each frame. The place of the frame in the file is twice this number. If `40000000` is added to it, the frame has a new palette: take it off first.

**A frame** has a sound chunk and a `VQFR`. Inside `VQFR` are:

| Chunk | Data |
|---|---|
| `CBF0`, `CBFZ` | a whole codebook: the pixels of each block, row by row |
| `CBP0`, `CBPZ` | a part of the next codebook. When all parts are there, join them, then unpack them, and use the result after the frame at hand has been shown |
| `CPL0`, `CPLZ` | palette: red, green, blue for each colour, of which the low 6 bits count |
| `VPT0`, `VPTZ` | the block numbers of the picture, from the left and from the top |

**Block numbers, version 2.** First the low bytes of all blocks, then all high bytes. If the high byte is `0F`, or `FF` in films with blocks of 4 rows, the block has one colour, and the low byte is that colour. Else high × 256 + low is the number of the block in the codebook.

**Block numbers, version 1.** Two bytes for each block, low byte first. If the high byte is `FF`, the block has the colour 255 − low. Else divide the number by 8.

**HiColor.** A codebook comes in one piece, in `CBFZ`. The later ones stand in a chunk `VQFL` before the frame. Its pixels have two bytes: blue in bits 0–4, green in 5–9, red in 10–14, and in bit 15 a mark for a clear pixel. If the first byte of the chunk is 0, the data after it is packed with a changed Format80, below. The block numbers are in `VPTR`, or `VPRZ` if packed with Format80. They are commands of two bytes, for each row of blocks from the left. The top three bits tell what to do:

| Bits | Meaning |
|---|---|
| 000 | leave as many blocks as the low 13 bits say |
| 001 | draw the block in the low byte *n* times |
| 010 | draw the block in the low byte, then *n* blocks whose numbers are the next *n* bytes |
| 011 | draw the block in the low 13 bits |
| 100 | the same, without its clear pixels |
| 101 | draw the block in the low 13 bits as often as the next byte says |
| 110 | the same, without its clear pixels |

Here *n* is (bits 8–12, plus 1) × 2.

**Format80**, also called LCW. Positions count bytes in the unpacked data:

| First byte | Meaning |
|---|---|
| `80` | end |
| `81`–`BF` | copy the next 1 to 63 bytes (low 6 bits) |
| `00`–`7F` | copy (bits 4–6, plus 3) bytes from what is unpacked already. The low 4 bits and the next byte tell how far back |
| `C0`–`FD` | copy (low 6 bits, plus 3) bytes from the position in the next two bytes |
| `FE` | two bytes count, one byte value: repeat the value |
| `FF` | two bytes count, two bytes position: copy from there |

In the changed kind, the positions after `C0`–`FD` and `FF` tell how far to go back instead.

**Sound.** `SND0` is plain, `SND1` is Westwood's own ADPCM, `SND2` is IMA ADPCM. MultimediaWiki has the tables for both.

## Open questions and notes

- The texts are not sure which flag marks HiColor. They name bits 2 and 4, or the 0 in the number of colours.
- When the header gives 0 for the frames that share a codebook, a new codebook comes in one piece.

## Sources

- [Wikipedia: The Legend of Kyrandia: Malcolm's Revenge](https://en.wikipedia.org/wiki/The_Legend_of_Kyrandia:_Malcolm%27s_Revenge), for the date
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [MultimediaWiki: VQA](https://wiki.multimedia.cx/index.php/VQA)
- [FFmpeg: `vqavideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vqavideo.c)
