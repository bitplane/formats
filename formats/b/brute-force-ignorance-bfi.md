---
id: brute-force-ignorance-bfi
name: "Brute Force & Ignorance film (BFI)"
also_known_as: ["BFI video", "Brute Force and Ignorance"]
kinds: ["video"]
extensions: ["bfi"]
mime_types: []
platforms: ["DOS"]
developers: ["Tsunami Media"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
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

# Brute Force & Ignorance film (BFI)

The films of the game Flash Traffic: City of Angels. They have 256 colours and 8-bit sound.

## How to recognise it

The file begins with `BF&I`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`bfi.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/bfi.c): reader of the file
- FFmpeg, [`bfi.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bfi.c): the packing of the pictures

## Samples

- [Flash Traffic: City of Angels](https://archive.org/details/flash-traffic-city-of-angels): the folder `BFI` of the first disc, for example `1001.BFI` of 18 October 1994, 17 MB (not opened)

## Original software

- [Flash Traffic: City of Angels](https://archive.org/details/flash-traffic-city-of-angels), Tsunami Media, 1994, three discs, for DOS
- [Flash Traffic: City of Angels, demo](https://archive.org/details/FLASH_201408), for DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BF&I` |
| 4 | 4 | not known |
| 8 | 4 | place of the first chunk, see below |
| 12 | 4 | number of pictures |
| 16 | 12 | not known |
| 28 | 4 | pictures in a second |
| 32 | 12 | not known |
| 44 | 4 | width |
| 48 | 4 | height |
| 52 | 8 | not known |
| 60 | 768 | 256 colours: red, green and blue, each from 0 to 63 |
| 828 | 4 | sound samples in a second |

FFmpeg starts to look for the first chunk 3 bytes before the place given at offset 8.

### Chunks

There is one chunk for each picture. A chunk begins with the letters `IVAS`. FFmpeg finds each chunk by searching for these letters from where the last one ended.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `IVAS` |
| 4 | 4 | size of the chunk |
| 8 | 4 | not known |
| 12 | 4 | place of the sound |
| 16 | 4 | not known |
| 20 | 4 | place of the picture |
| 24 | place of the picture − place of the sound | sound: one channel, 8 bits, unsigned |
| | size of the chunk − place of the picture | the picture |

Only the differences between the two places and the size are used. The sound is taken to start right after the 24 bytes.

### Pictures

The picture begins with a number of 4 bytes, the size when unpacked. It is packed with codes. The field is filled from left to right and from the top down, as one long line of width × height pixels. Pixels that aren't written stay as in the picture before.

Each code is a byte. The top 2 bits are the kind, the low 6 bits the length. If the length is 0, the real one follows:

- kind 1: 1 byte for the length, then 2 bytes for the distance
- other kinds: 2 bytes for the length. If the kind is 2 and this is 0 too, the picture ends.

If the length isn't 0 and the kind is 1, 1 byte for the distance follows.

| Kind | Meaning |
|---|---|
| 0 | that many pixels follow |
| 1 | copy length × 4 pixels from the place that lies the distance before the current one. The two parts may overlap |
| 2 | that many pixels stay as they are |
| 3 | two bytes follow, a pair of colours. The pair is written as many times as the length says |

The first picture has nothing before it, so its field starts out empty (0).

## Open questions and notes

This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Flash_Traffic:_City_of_Angels>
- [`bfi.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/bfi.c)
- [`bfi.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bfi.c)
