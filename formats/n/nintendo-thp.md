---
id: nintendo-thp
name: "Nintendo THP film"
also_known_as: ["THP", "GameCube THP Video"]
kinds: ["video"]
extensions: ["thp"]
mime_types: []
platforms: ["GameCube", "Wii"]
developers: ["Nintendo"]
first_released: ""
date_basis: "no source"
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

# Nintendo THP film

The usual film format of games for the GameCube and the Wii. Each picture is a JPEG file with one small change, and the sound is packed with an ADPCM of Nintendo.

## How to recognise it

The file begins with `THP` and a byte 0. FFmpeg also checks that the pictures in a second at offset 16 are between 0.1 and 1000.

## Versions and variants

Versions 0x10000 and 0x11000. In the second, the part for the pictures in the head is 4 bytes longer.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`thp.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/thp.c): reader of the file
- FFmpeg, [`mjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegdec.c): the pictures
- FFmpeg, [`adpcm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/adpcm.c): the sound
- [Nintendo Wii SDK documentation](https://archive.org/details/wii-sdk): `Wii SDK.zip` has the maker's own paper `THP.pdf`. It was not opened for this page

## Samples

None recorded yet.

## Original software

- [Mario Kart Wii](https://archive.org/details/mario-kart-wii-usa-en-fr-es_202406) (Nintendo, 2008, Wii), American
- [Super Mario Sunshine](https://archive.org/details/super-mario-sunshine-usa) (Nintendo, 2002, GameCube), American
- [Full Revolution SDK](https://archive.org/details/rvl_sdk): the development kit for the Wii. Nintendo did not publish it

Which of them have such films was not looked at. None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `THP`, 0 |
| 4 | 4 | version |
| 8 | 4 | largest size of a frame |
| 12 | 4 | largest number of samples |
| 16 | 4 | pictures in a second, floating point |
| 20 | 4 | number of frames |
| 24 | 4 | size of the first frame |
| 28 | 4 | size of all data |
| 32 | 4 | place of the list of tracks |
| 36 | 4 | place of a list of frames |
| 40 | 4 | place of the first frame |
| 44 | 4 | place of the last frame |

**List of tracks.** The number of tracks (4) and 16 bytes with their kinds: 0 pictures, 1 sound. Then the details for each track:

- pictures: width (4), height (4). In version 0x11000 there is one more number (4) that isn't known
- sound: channels (4), samples in a second (4), number of samples (4)

**Frames.** The frames follow each other from the first one on.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the next frame |
| 4 | 4 | size of the last frame |
| 8 | 4 | size of the picture |
| 12 | 4 | size of the sound. Only if there is sound |
| 12 or 16 | | the picture, then the sound |

**Pictures.** Each is a JPEG file with its own tables. The difference: in the packed data after the head, JPEG puts a byte 0 after each byte 0xFF. These bytes are missing here. A reader has to unpack the data to find its end. To get a normal JPEG file, put a 0 after each 0xFF in the packed data.

**Sound.** Each piece has the size of the data for each channel (4) and the number of samples (4). Then come 16 numbers of 2 bytes for each channel, and two earlier samples (2, 2) for each channel. The samples come in groups of 8 bytes for 14 samples, one channel after the other: the first byte has the number of a pair of factors in bits 4 to 6 and a shift in the lower 4 bits, then 14 differences of 4 bits follow, the upper half first. Sample = (last × first factor + the one before × second factor) ÷ 2048 + difference × 2^shift.

## Open questions and notes

FFmpeg uses the two earlier samples only from the first piece.

This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- FFmpeg, [`mjpegdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegdec.c): the maker
- [`thp.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/thp.c)
- [`adpcm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/adpcm.c)
