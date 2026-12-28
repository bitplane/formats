---
id: delphine-cin
name: "Delphine Software film (CIN)"
also_known_as: ["Delphine CIN"]
kinds: ["video"]
extensions: ["cin"]
mime_types: []
platforms: ["DOS"]
developers: ["Delphine Software International"]
first_released: "<=1995"
date_basis: "sourced limit: the dates of the films in the demo of Fade to Black"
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

# Delphine Software film (CIN)

The film format of games by Delphine Software, with 256 colours and sound. Pictures are stored whole or as the difference to the last one, and packed in one or two steps. Other formats with the ending `.cin` have nothing to do with it, such as [Quake II cinematic (CIN)](../q/quake-2-cin.md).

## How to recognise it

The file begins with the bytes `00 00 AA 55`. The bytes 12 to 17 are always `22 56 00 00 10 00`: 22,050 samples, 16 bits, one channel.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`dsicin.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dsicin.c): reader of the file
- FFmpeg, [`dsicinvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dsicinvideo.c): the packing of the pictures

## Samples

- [Fade to Black, demo](https://archive.org/details/FadeToBlack_831): `F2BDEMO/DATA/DDTITLE.CIN`, `DDLOGO.CIN`, `DDGAMEOV.CIN` and others of 29 June 1995 in `f2bdemo.zip` (not opened)

## Original software

- [Fade to Black, demo](https://archive.org/details/FadeToBlack_831), Delphine Software, 1995, for DOS
- [Fade to Black](https://archive.org/details/Fade_to_Black_1995_Electronic_Arts_M3_), 1995, the CD, for DOS
- [Moto Racer, demos](https://archive.org/details/motoracerdemosandextras), 1997, for Windows. Whether they have films of this kind was not checked

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x55AA0000 |
| 4 | 4 | size of a picture |
| 8 | 2, 2 | width, height |
| 12 | 4 | sound samples in a second, 22,050 |
| 16 | 1 | bits of a sample, 16 |
| 17 | 1 | stereo, 0 |
| 18 | 2 | size of the sound of a frame |

FFmpeg plays 12 pictures in a second. From offset 20 on come the frames:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | method of the picture |
| 1 | 1 | kind of the sound |
| 2 | 2 | number of colours, with sign |
| 4 | 4 | size of the picture |
| 8 | 4 | size of the sound |
| 12 | 4 | 0xAA55AA55 |
| 16 | | colours, picture, sound |

**Colours.** If the number is above 0, that many colours of 3 bytes follow, starting with colour 0. If it is below 0, there are −number entries of 4 bytes, each with the number of the colour first. The three bytes are blue, green, red, from 0 to 255.

The sound is packed as 8 bits for each sample; its method isn't described here.

### Pictures

| Method | Steps |
|---|---|
| 9 | runs |
| 34 | runs, difference |
| 35 | codes, runs |
| 36 | codes, runs, difference |
| 37 | codes |
| 38 | LZ |
| 39 | LZ, difference |

With other methods nothing is unpacked. The first row of the result is the **bottom** row of the picture.

**Difference.** Each byte of the last picture is added to the byte at the same place. Only the lowest 8 bits count.

**Runs.** A byte *n*:

- 0–127: *n* + 1 bytes follow
- 128–255: the next byte is written *n* − 127 times

**Codes.** The data begins with a table of 15 bytes. Then it is read in halves of a byte, the upper half first. 0 to 14 mean the byte at that place of the table. 15 means that the next 8 bits are the byte itself.

**LZ.** A byte with 8 flags is followed by 8 steps, for which the lowest flag comes first:

- 1: one byte follows
- 0: a number of 2 bytes. Copy (number & 15) + 2 bytes; the distance back is (number >> 4) + 1. The two parts may overlap

## Open questions and notes

This rests on one reader. No search for a second one was made.

## Sources

- Date: the list of files of the [demo of Fade to Black](https://archive.org/details/FadeToBlack_831)
- FFmpeg, [`dsicinvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dsicinvideo.c): the maker
- [`dsicin.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/dsicin.c)
