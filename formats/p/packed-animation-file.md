---
id: packed-animation-file
name: "Packed Animation File (PAF)"
also_known_as: ["PAF"]
kinds: ["animation"]
extensions: ["paf"]
mime_types: []
platforms: ["Windows"]
developers: ["Amazing Studio"]
first_released: "<=1998"
date_basis: "sourced limit: the year of Heart of Darkness. The signature has 1992-96"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Packed Animation File (PAF)

The films of the game Heart of Darkness on Windows, with 256 colours and usually 256 × 192 pixels. Four pictures are kept in memory, and squares of 4 × 4 pixels are taken from any of them. The file is cut into pieces of 2048 bytes, and picture and sound arrive in them a little before they are needed.

## How to recognise it

The file starts with the text `Packed Animation File V1.0`, a byte 0x0A, `(c) 1992-96 Amazing Studio`, and the bytes 0x0A 0x1A.

The game has its films in one file, `hod.paf`. It starts with numbers of 4 bytes, the place of each film, and the first bytes of the full version are `C8 00 00 00`.

## Versions and variants

None recorded. The film files of the demo and other editions have different names (`hod_demo.paf`, `hod_demo2.paf`, `hod_oem.paf`), but the same layout. The PlayStation version of the game uses the console's own film format.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | shows and converts single films |
| [hode](https://github.com/cyxx/hode) | plays them from `hod.paf`, as a new engine for the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg: [reader of the file](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/paf.c) and [of the pictures](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/pafvideo.c)
- hode: [reader and player](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/paf.cpp)
- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=Packed_Animation_File), without the way the squares are packed

## Samples

- [Heart of Darkness](https://archive.org/details/heart-of-darkness-1998-eng.w): `paf/hod.paf` on the disc image `HOD_GB.iso`

## Original software

- [Heart of Darkness](https://archive.org/details/heart-of-darkness-1998-eng.w) (1998, Windows): disc image, English
- [Heart of Darkness 1.1.04](https://archive.org/details/heart-of-darkness-us-1998-win-1.1.04us) (1998, Windows), American
- [Heart of Darkness 1.1.03](https://archive.org/details/hod-v-1.1.03-fr) (Windows), French
- [Heart of Darkness](https://archive.org/details/heart-of-darkness_deutsch) (Windows), German

## Related formats

None known.

## Technical specification

Numbers have the low byte first unless it says otherwise.

| Offset | Size | Meaning |
|---|---|---|
| 0x84 | 4 | number of frames |
| 0x88 | 4 | time of a frame in milliseconds |
| 0x8C | 4 | width |
| 0x90 | 4 | height |
| 0x94 | 4 | not used by the readers |
| 0x98 | 4 | size of a piece, 2048 |
| 0x9C | 4 | number of pieces to read before the first frame |
| 0xA0 | 4 | number of all pieces |
| 0xA4 | 4 | where the pieces start |
| 0xA8 | 4 | size of the buffer for pictures, in pieces |
| 0xAC | 4 | size of the buffer for sound, in pieces |

At 2048 three tables follow, with 4 bytes for each entry. Each table is filled up to a multiple of 2048 bytes.

1. for each frame: how many pieces to read
2. for each frame: where its data starts in the buffer for pictures
3. for each piece: where to put it. If the highest bit is set it goes to the buffer for sound, otherwise to the one for pictures. The other bits are the place in bytes

**Frame.** The first byte:

| Bits | Meaning |
|---|---|
| 0x0F | way of packing: 0, 1, 2 or 4 |
| 0x10 | only for way 0: the new squares start at a multiple of 4 bytes |
| 0x20 | clear all four pictures and the palette to 0 and start again with picture 0 |
| 0x40 | colours follow: number of the first, how many less 1, then red, green and blue from 0 to 63 |

Each frame is drawn into the next of the four pictures. After picture 3 comes picture 0. Rows go from top to bottom.

| Way | Data |
|---|---|
| 1 | 2 bytes to skip, then plain pixels |
| 2 | number of the picture to copy |
| 4 | 2 bytes to skip, then runs. A code byte with a sign: from 0 to 127, that many pixels and one more follow. Below 0, 1 − code pixels have the colour of the next byte |
| 0 | squares, see below |

**Way 0** has four parts. A place is a number of 2 bytes with the **high** byte first: 2 bits for the picture, 7 for y and 7 for x, both in steps of 2 pixels.

1. New squares: a byte with the number of runs. If it isn't 0 and bit 0x10 is set, bytes are skipped until the distance from the start of the frame is a multiple of 4. Each run has a place, the number of squares (2 bytes) and 16 pixels for each square, row by row. The squares of a run lie side by side. After the last column it goes on 4 rows further down.
2. For each square of the picture, row by row, the place to copy it from.
3. Size of the next part (2 bytes) and 2 bytes to skip. Then half a byte for each square, the upper half first. It chooses one of 16 lists of steps.
4. The data for these steps.

The steps change half a square, which is 4 × 2 pixels. A mask byte has the upper row in its upper half and the left pixel in the highest bit of each half.

| Step | Half | Data | What it does |
|---|---|---|---|
| 2 | upper | colour, mask | the marked pixels get the colour |
| 3 | lower | colour, mask | the same |
| 4 | lower | mask | the same with the colour of the step before |
| 5 | upper | place, mask | the marked pixels are copied from the square at this place |
| 6 | lower | place, mask | the same with the lower half of that square |
| 7 | lower | mask | the same with the place of the step before |

| Half byte | Steps | Half byte | Steps |
|---|---|---|---|
| 0 | none | 8 | 5, 5 |
| 1 | 2 | 9 | 3 |
| 2 | 5, 7 | 10 | 6, 6 |
| 3 | 5 | 11 | 2, 4 |
| 4 | 6 | 12 | 2, 4, 5, 7 |
| 5 | 5, 7, 5, 7 | 13 | 2, 4, 5 |
| 6 | 5, 7, 5 | 14 | 2, 4, 6 |
| 7 | 5, 7, 6 | 15 | 2, 4, 5, 7, 5, 7 |

**Sound** has 22050 samples in a second for two channels. It comes in parts of 4922 bytes: a table of 256 values with 2 bytes and a sign, then 2 × 2205 bytes that are numbers in the table, left and right in turn.

## Open questions and notes

- For the first frame FFmpeg only reads the pieces of 0x9C, and for each later one the number that the table has for the frame before. hode also reads the first number of the table before the first frame.
- Both readers work out the end of a row for the runs of new squares in a way that is only right if a run starts at the left edge.
- The description calls the sound plain samples of 16 bits. Both readers have the table.

## Sources

- Date: <https://en.wikipedia.org/wiki/Heart_of_Darkness_%28video_game%29>
- [reader of the file](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/paf.c)
- [of the pictures](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/pafvideo.c)
- [reader and player](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/paf.cpp)
- [description](https://wiki.multimedia.cx/index.php?title=Packed_Animation_File)
