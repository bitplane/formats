---
id: interplay-mve
name: "Interplay film (MVE)"
also_known_as: ["MVE", "Interplay MVE", "Interplay Video"]
kinds: ["video"]
extensions: ["mve", "mv8"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Interplay"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game Stonekeep"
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

# Interplay film (MVE)

The film format of games by Interplay and of others that used its tools. It is a chain of commands for the player: make buffers, set colours, draw, play sound, show the picture. The picture is built from squares of 8 × 8 pixels, for which there are 16 ways of storing.

## How to recognise it

`Interplay MVE File`, then the bytes `1A 00 1A 00 00 01 33 11`.

## Versions and variants

- Drawing command 0x11: 256 colours or 15 bits, 16 ways
- Drawing commands 0x06 and 0x10: other packings, plain squares and copies only
- The older format [M95 video (Interplay)](../i/interplay-m95.md) isn't the same

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |
| [ScummVM](https://www.scummvm.org/) | plays films with the commands 0x06 and 0x10 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`ipmovie.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ipmovie.c) and [`interplayvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/interplayvideo.c): reader
- ScummVM, [`mve_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/mve_decoder.cpp): another reader, without command 0x11
- [MultimediaWiki: Interplay MVE](https://wiki.multimedia.cx/index.php/Interplay_MVE): description, with a list of games

## Samples

- [samples.mplayerhq.hu, `game-formats/interplay-mve`](https://samples.mplayerhq.hu/game-formats/interplay-mve/): films from several games, such as `interplay-logo.mve` and `baldursgate-logo.mve`
- [Redneck Rampage Rides Again](https://archive.org/details/msdos_Redneck_Rampage_Rides_Again_1998): `RedRamRA/RIDES/REDINT.MVE`
- [dexvert samples: interplayMVE](https://sembiance.com/fileFormatSamples/video/interplayMVE/)

## Original software

- [Stonekeep, demo](https://archive.org/details/sksample), 1995, for DOS
- [Fallout, demo](https://archive.org/details/FalloutDemo), April 1997, for DOS and Windows
- [Baldur's Gate, demo](https://archive.org/details/BALDUR), 1998, for Windows
- [Descent 3, demo](https://archive.org/details/D3DEMO_ISO), 1999, for Windows
- [Descent II, demo for Macintosh](https://archive.org/details/tucows_205997_Descent_II), 1998
- [Descent II: Destination Quartzon](https://archive.org/details/decentiidestinationquartzon), 1996; image of the CD
- [Redneck Rampage Rides Again](https://archive.org/details/msdos_Redneck_Rampage_Rides_Again_1998), 1998, for DOS

MultimediaWiki names these games for the format. None of them was opened for this page, and the demos may leave the films out.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 20 | `Interplay MVE File`, 0x1A, 0 |
| 20 | 2 | 0x001A |
| 22 | 2 | 0x0100 |
| 24 | 2 | 0x1133 |
| 26 | | blocks |

FFmpeg also finds a film whose signature comes later in a file.

**Blocks.** Size of the commands in it (2), kind (2), commands.

| Kind | Meaning |
| --- | --- |
| 0 | start of the sound |
| 1 | only sound |
| 2 | start of the picture |
| 3 | picture |
| 4 | close down |
| 5 | end |

**Commands.** Size of the data (2), command (1), version (1), data.

| Command | Data |
| --- | --- |
| 0x00 | end of the film |
| 0x01 | end of the block |
| 0x02 | time: a (4), b (2). A frame lasts a × b microseconds |
| 0x03 | sound: unknown (2), flags (2), samples in a second (2), size of the buffer (2, in version 1 it can be 4). Flags: bit 0 two channels, bit 1 16 bits, bit 2 packed (only in version 1) |
| 0x04 | start or stop the sound |
| 0x05 | picture: width / 8 (2), height / 8 (2), number of buffers (2), 15-bit colours if not 0 (2). Versions 0 and 1 can have only the first numbers |
| 0x06, 0x10, 0x11 | draw, see below |
| 0x07 | show the picture: first colour (2), number of colours (2), unknown (2) |
| 0x08 | sound: number (2), mask of the sound tracks (2), size after unpacking (2), data |
| 0x09 | silence: number (2), mask (2), size (2) |
| 0x0A | size of the screen: width (2), height (2), flags (2) |
| 0x0B | make a gradient of colours |
| 0x0C | palette: first colour (2), number (2), then red, green, blue with 6 bits each. After an odd number of colours there is one more byte |
| 0x0D | packed palette |
| 0x0E | map of the squares that don't change |
| 0x0F | map of the ways |
| 0x12–0x15 | unknown |

A packed palette (0x0D) and a gradient (0x0B) are only skipped by the readers, so their data isn't known here.

**Command 0x11.** Command 0x0F before it holds 4 bits for each square of 8 × 8 pixels, the lower half of a byte first. The squares go from left to right and from top to bottom. The data of 0x11 starts with 14 bytes that aren't used by the readers. Then come the bytes for the squares, in the same order.

"Last" is the last picture, "older" the one before it. A bit 0 stands for the first colour P0. In a group of bits the lowest one belongs to the first pixel, at the left of the top row.

| Way | Bytes | Meaning |
| --- | --- | --- |
| 0x0 | 0 | same place of the last picture |
| 0x1 | 0 | same place of the older picture |
| 0x2 | 1 | copy from the older picture, see "near" |
| 0x3 | 1 | copy from this picture, see "near", with both signs turned |
| 0x4 | 1 | copy from the last picture: x = lower half − 8, y = upper half − 8 |
| 0x5 | 2 | copy from the last picture: x, y, signed bytes |
| 0x6 | 0 | nothing is done, meaning unknown |
| 0x7 | 4 or 10 | 2 colours |
| 0x8 | 12 or 16 | 2 colours for each part |
| 0x9 | 8, 12 or 20 | 4 colours |
| 0xA | 24 or 32 | 4 colours for each part |
| 0xB | 64 | all pixels |
| 0xC | 16 | a colour for each 2 × 2 pixels |
| 0xD | 4 | a colour for each 4 × 4 pixels: top left, top right, bottom left, bottom right |
| 0xE | 1 | one colour |
| 0xF | 2 | a pattern of two colours: rows 0, 2, 4, 6 start with the first, the others with the second, and they take turns |

**Near.** For a byte b below 56: x = 8 + b % 7, y = b / 7. From 56 on: x = −14 + (b − 56) % 29, y = 8 + (b − 56) / 29. The sign % is the rest of the division.

If a copy starts left of the picture or beyond its right edge, it goes on in the row above or below.

**Way 0x7.** P0, P1.

- P0 ≤ P1: 8 bytes, one for each row
- P0 > P1: 2 bytes, a bit for each 2 × 2 pixels

**Way 0x8.** P0, P1.

- P0 ≤ P1: the four quarters of 4 × 4 pixels, in the order top left, bottom left, top right, bottom right. Each has two colours and 2 bytes of bits. The first two colours were already read
- P0 > P1: 4 bytes of bits for the first half, P2, P3, 4 bytes of bits for the second half with these two colours. With P2 ≤ P3 the halves are left and right, 4 pixels wide, else top and bottom

**Way 0x9.** P0, P1, P2, P3, then 2 bits for each part, the lowest ones first.

| Order | Bytes | Parts |
| --- | --- | --- |
| P0 ≤ P1, P2 ≤ P3 | 16 | single pixels |
| P0 ≤ P1, P2 > P3 | 4 | 2 × 2 pixels |
| P0 > P1, P2 ≤ P3 | 8 | 2 pixels side by side |
| P0 > P1, P2 > P3 | 8 | 2 pixels one above the other |

**Way 0xA.** P0, P1, P2, P3.

- P0 ≤ P1: four quarters in the order of way 0x8, each with 4 colours and 4 bytes with 2 bits a pixel
- P0 > P1: 8 bytes for the first half, 4 colours P4 to P7, 8 bytes for the second half with these. With P4 ≤ P5 the halves are left and right, else top and bottom

**With 15-bit colours** each colour has 2 bytes (5 bits each, red highest). The differences:

- The colours aren't compared. Instead of P0 ≤ P1 the highest bit of P0 must be 0, instead of P2 ≤ P3 that of P2, and instead of P4 ≤ P5 that of P4
- After the 14 unused bytes come 2 bytes v. The bytes for the ways 0x2, 0x3 and 0x4 are read from a separate place, 14 + v bytes after the start of the data. All else follows after v
- Way 0x6: copy from the older picture with x, y as signed bytes
- Way 0xF: the same as way 0x1

**Command 0x06.** The data has 14 unused bytes, a map with 2 bytes for each square, and pixels. First all squares with a 0 in the map take 64 pixels each from the data. Then the others are copied: with the highest bit set from the last picture, else from this one. The low 15 bits less 0x4000 are the distance in pixels, rows × width + columns, from the place of the square.

**Command 0x10.** Commands 0x0E and 0x0F before it give a map of changed squares and a map as in 0x06, but only for the changed squares. The changed squares are drawn as in 0x06, after 14 unused bytes, but into two pictures of their own that take turns: "last" is the one drawn before this. Then the changed squares are copied from there to the picture on the screen, and the others stay as they were.

The map of 0x0E is made of numbers of 2 bytes, read from the highest bit: 1 means changed. The lowest bit that is 1 is only the end mark of the number, so a number holds up to 15 squares.

**Packed sound.** A number of 2 bytes for each channel is the first sample. Then each byte stands for a step that is added to the last sample of its channel, and the sum is limited to 16 bits. The table of the 256 steps is in FFmpeg's [`dpcm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/dpcm.c) and isn't copied here.

## Open questions and notes

- FFmpeg reads plain sound of a film with 8 bits as unsigned, with 16 bits as signed with the low byte first.
- In ScummVM the squares for command 0x06 and 0x10 can also have 15-bit colours, FFmpeg refuses that.

## Sources

- Date: [Stonekeep, demo](https://archive.org/details/sksample), and [MultimediaWiki](https://wiki.multimedia.cx/index.php/Interplay_MVE), which names the game for the format
- [`ipmovie.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/ipmovie.c)
- [`interplayvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/interplayvideo.c)
- [`mve_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/mve_decoder.cpp)
