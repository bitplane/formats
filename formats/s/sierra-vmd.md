---
id: sierra-vmd
name: "Video and Music Data (Sierra, Coktel Vision)"
also_known_as: ["VMD", "Sierra VMD", "Coktel VMD"]
kinds: ["video"]
extensions: ["vmd"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Coktel Vision", "Sierra On-Line"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the first game found that uses it"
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

# Video and Music Data (Sierra, Coktel Vision)

The film format of games by Coktel Vision and Sierra. It holds pictures in 256 colours or in true colour, sound, subtitles by number, and even whole files. Pictures are often only a part of the field, and what they don't touch stays from before.

## How to recognise it

There is no signature. The first two bytes are `2E 03` (814, the size of the head without these two bytes).

## Versions and variants

- Version bits: 2 without 8 means that another packing is used, named by four letters at offset 24. Files with `iv3` there hold Intel Indeo 3
- Version bit 4 means more than one byte for each pixel
- ScummVM knows of files of the later "Addy 5" programs whose head has only 50 bytes and no palette. It can't read them fully
- The older film format of Coktel Vision is [Coktel Vision film (IMD)](../c/coktel-imd.md)

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films with 256 colours |
| [ScummVM](https://www.scummvm.org/) | plays them in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`sierravmd.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/sierravmd.c) and [`vmdvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vmdvideo.c): reader of the file and of the pictures
- ScummVM, [`coktel_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/coktel_decoder.cpp): another reader

## Samples

- In [`PHANTAS1.ISO`](https://archive.org/details/phantasmagoria-1995-sierra-online-ms-dos-cd-rom) and `PHANTAS2.ISO` of Phantasmagoria, folder `VMD`: 14 and 10 films, for example `VMD/999.VMD` (538,335 bytes) on the first disc

## Original software

- [Phantasmagoria](https://archive.org/details/phantasmagoria-1995-sierra-online-ms-dos-cd-rom), DOS, 1995: all seven discs. ScummVM plays its films with its [VMD player](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/graphics/video32.h)
- [The Bizarre Adventures of Woodruff and the Schnibble](https://archive.org/details/woodruff-and-the-schnibble-of-azimuth-1995-cdeu), 1995, by Coktel Vision; ScummVM's list has a demo of it with a file [`wooddem3.vmd`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/gob/detection/tables_woodruff.h)
- [Urban Runner](https://archive.org/details/urbanrcd3), in Italian: four discs, by Coktel Vision; its demo has [`demo.vmd`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/gob/detection/tables_urban.h) in the same list


## Related formats

None known.

## Technical specification

From the sources of FFmpeg and ScummVM. Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 814 |
| 2 | 2 | bytes for a pixel − 1. Only counts with version bit 4 |
| 4 | 2 | version, a set of bits |
| 6 | 2 | number of frames |
| 8 | 2, 2 | place on the screen: x, y |
| 12 | 2, 2 | width, height. 0 if there are no pictures |
| 16 | 2 | flags. 0x80: with more than one byte for a pixel it is 2 bytes, otherwise 3 |
| 18 | 2 | number of parts in each frame |
| 20 | 4 | place of the first frame |
| 24 | 4 | letters of the packing |
| 28 | 768 | 256 colours: red, green and blue, each from 0 to 63 |
| 796 | 4 | space needed for a picture |
| 800 | 4 | space needed for unpacking |
| 804 | 2 | sound samples in a second, 0 if there is no sound |
| 806 | 2 | length of a piece of sound, with sign. Below 0 the samples have 16 bits |
| 808 | 2 | number of pieces in the first part of the sound |
| 810 | 2 | flags of the sound. 0x8000 and 0x200 are two kinds of stereo, 0x10 another packing |
| 812 | 4 | place of the lists |

With sound, a frame lasts as long as one piece of sound. Without it, FFmpeg takes 10 frames in a second, ScummVM 12.

### Lists

At the place given at offset 812 there is first an entry of 6 bytes for each frame: 2 bytes that aren't known and the place in the file (4). Then come 16 bytes for each part of each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind: 0 end of the parts for playing, 1 sound, 2 picture, 3 a file, 4 not known, 5 subtitle |
| 1 | 1 | not known |
| 2 | 4 | size |
| 6 | 10 | depends on the kind |

The parts of a frame stand one after the other, beginning at the place of the frame.

For a picture the 10 bytes are the first and last column and row that it covers, and flags:

| Offset | Size | Meaning |
|---|---|---|
| 6 | 2, 2 | left, top |
| 10 | 2, 2 | right, bottom. Both still belong to the picture |
| 14 | 1 | not known |
| 15 | 1 | flags. 2: new colours stand in front of the picture |

The numbers are places on the screen, so the x and y of the head have to be taken away.

For a sound, offset 6 has 1 (one piece), 2 (several pieces, with 4 bytes in front whose bits tell which of them are silent) or 3 (silence). The packing of the sound isn't described here. For a subtitle, offset 6 has its number.

A part of kind 3 begins with the real size of the file (4) and its name (16).

### Pictures

With flag 2, the part starts with the number of the first new colour (1), the number of new colours − 1 (1) and room for 256 colours (768 bytes, 0 to 63). FFmpeg ignores the first two bytes and always reads 256 colours.

Then comes the method (1). If its top bit is set, the rest is packed with LZ, see below. The lower bits are:

| Method | Meaning |
|---|---|
| 1 | rows with gaps |
| 2 | plain pixels |
| 3 | rows with gaps and runs |
| 0x42 | plain, each byte is four pixels side by side |
| other, lower half 2 | plain, each row counts twice |
| other | as 1, each row counts twice |

FFmpeg knows only 1, 2 and 3.

**Rows with gaps (1).** Each row of the covered part has codes until it is full:

- 0–127: code + 1 pixels stay as in the last picture
- 128–255: code − 127 pixels follow

**Rows with gaps and runs (3).** The same, but if the byte after a code from 128 up is 0xFF, this byte is dropped and the code − 127 pixels are packed as follows. If their number is odd, one plain pixel comes first. For the rest, a byte *n* tells:

- 0–127: two pixels follow, the pair is written *n* times
- 128–255: (*n* − 128) × 2 pixels follow

This goes on until all pixels of the code are there.

**More than one byte for a pixel.** The data is unpacked in the same way, as if each byte were a pixel; the width counts bytes. With 2 bytes a pixel has 5 bits each of red, green and blue, with blue in the lowest. With 3 bytes the order is blue, green, red. ScummVM takes pure black as see-through.

### LZ

| Size | Meaning |
|---|---|
| 4 | size when unpacked |
| 4 | `34 12 78 56`, may be missing |
| | the data |

The window has 4096 bytes and begins filled with 0x20. The first byte is written at 0x111 if the four bytes are there, at 0xFEE if not.

A byte with 8 flags is followed by 8 steps, for which the lowest flag comes first:

- 1: one byte follows
- 0: two bytes, *a* and *b*. Copy (*b* & 15) + 3 bytes from place *a* + (*b* >> 4) × 256 of the window. If the four bytes were there and the length is 18, one more byte follows, and the length is that byte + 18

Every byte that is written also goes into the window. It ends when the size is reached, which can be in the middle of 8 steps.

## Open questions and notes

- The kinds 0x42 and the ones with double rows are only in ScummVM.
- FFmpeg notes that the stereo sound of the game Shivers 2 (0x200) gives its length for one channel.

## Sources

- Date: [Phantasmagoria](https://archive.org/details/phantasmagoria-1995-sierra-online-ms-dos-cd-rom) (1995; films of July to September 1995), a game with such films by [ScummVM's source](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/sci/graphics/video32.h)
- ScummVM, [`coktel_decoder.h`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/coktel_decoder.h): the maker
- [`sierravmd.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/sierravmd.c)
- [`vmdvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vmdvideo.c)
- [`coktel_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/coktel_decoder.cpp)
