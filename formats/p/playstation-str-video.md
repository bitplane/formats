---
id: playstation-str-video
name: "PlayStation STR video"
also_known_as: ["STR", "MDEC video", "BS"]
kinds: ["video"]
extensions: ["str", "bs"]
mime_types: []
platforms: ["PlayStation"]
developers: ["Sony"]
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
needs: ["date", "samples", "documentation"]
---

# PlayStation STR video

The usual film of games for the first PlayStation. Pictures and sound are spread over the sectors of the disc. The pictures are packed like key pictures of MPEG-1, for a chip that is called MDEC.

## How to recognise it

In sectors of 2352 bytes: the byte 0, ten times 0xFF and 0 at the start of each. The part for a film starts with 0x60 0x01 0x01 0x80.

## Versions and variants

- Whole sectors of 2352 bytes, also after a head of 44 bytes with `RIFF` and `CDXA`
- Only the 2048 bytes that a computer normally reads. A part of the sound is lost
- Packing in version 2 and 3. Some games use others

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts files with whole sectors |
| [jPSXdec](https://github.com/m35/jpsxdec) | finds and converts films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`psxstr.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/psxstr.c) and [`mdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mdec.c): reader
- dexvert, [`mdecVideoStream.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/mdecVideoStream/mdecVideoStream.txt): description, with a reader beside it whose file says it was written by an AI program
- Reverse Engineering Wiki, [PlayStation STR Video](https://rewiki.miraheze.org/wiki/PlayStation_STR_Video): list of games and programs

## Samples

None recorded yet.

## Original software

- [PlayStation SDK 4.4](https://archive.org/details/playstation-sdk_202301) (Sony, Japan)
- [PSY-Q for the PlayStation](https://archive.org/details/disc-2.7z_202504) (1995)
- [PsyQ SDK 4.6](https://archive.org/details/psyq-sdk) (Sony). Changed copy: "altered and messy", by its description; no unchanged copy of this version was found

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Sector of 2352 bytes:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 12 | 0, ten times 0xFF, 0 |
| 12 | 4 | place on the disc |
| 16 | 1 | number of the file |
| 17 | 1 | channel, 0 to 31 |
| 18 | 1 | kind. 2 or 8: picture, 4: sound |
| 19 | 1 | for sound: bit 0 two channels, bit 2 18,900 samples in a second, else 37,800 |
| 20 | 4 | the same 4 bytes again |
| 24 | | data: 2048 bytes and check numbers, or 2304 bytes of sound |

**Picture sector**, counted from its data:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | 0x60, 1, 1, 0x80 |
| 4 | 2 | number of this part, from 0 on |
| 6 | 2 | parts of the picture |
| 8 | 4 | number of the picture, usually from 1 on |
| 12 | 4 | size of the packed picture |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 8 | copy of the first 8 bytes of the packed picture |
| 28 | 4 | 0 |
| 32 | 2016 | part of the packed picture |

The parts are put together by their numbers and cut to the size at 12.

**Packed picture:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | size when half unpacked, in units of 4 bytes, a multiple of 32 |
| 2 | 2 | 0x3800 |
| 4 | 2 | factor q |
| 6 | 2 | version, 2 or 3 |
| 8 | | bits |

The bits are read as numbers of 2 bytes, each from the highest bit to the lowest. The picture has parts of 16 × 16 pixels, **column by column**: from top to bottom, then the next column to the right. A part has six squares of 8 × 8: Cr, Cb, and four of brightness (top left, top right, bottom left, bottom right).

**First number of a square.** In version 2 it has 10 bits, signed. In version 3 a code gives the number of bits s, then s bits give a difference d as in MPEG-1 (if the highest of them is 0, take off 2^s − 1). 4 × d is added to the last first number of the same kind (brightness, Cb or Cr). These start at 0 in each picture.

| s | Cb and Cr | Brightness |
| --- | --- | --- |
| 0 | 00 | 100 |
| 1 | 01 | 00 |
| 2 | 10 | 01 |
| 3 | 110 | 101 |
| 4 | 1110 | 110 |
| 5 | 11110 | 1110 |
| 6 | 111110 | 11110 |
| 7 | 1111110 | 111110 |
| 8 | 11111110 | 1111110 |

**The other numbers** use the table of MPEG-1 for run and level, each followed by a bit for the sign, in zigzag order:

- `10` ends the square. The short code that MPEG-1 has for the first number isn't used.
- After `000001` come 6 bits for the run and 10 bits for the level, signed.

After the last square there are 10 more bits: `0111111111` in version 2 and `1111111111` in version 3.

**Factors.** The first number is multiplied by 2. The others are multiplied by q × M / 8, where M is the standard table for key pictures of MPEG-1 with 2 as the first number. After the transform 128 is added. For levels that come after `000001`, FFmpeg turns an even result into the odd number below it.

**Sound** is XA ADPCM: 18 groups of 128 bytes in a sector.

The rate of the pictures isn't in the file. It follows from the speed of the disc and the number of sectors. FFmpeg takes 15 in a second.

## Open questions and notes

- FFmpeg and the description of dexvert agree on the packing. They count the first number differently, with the same result.

## Sources

- Date: no source
- [`psxstr.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/psxstr.c)
- [`mdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mdec.c)
- [`mdecVideoStream.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/mdecVideoStream/mdecVideoStream.txt)
- [PlayStation STR Video](https://rewiki.miraheze.org/wiki/PlayStation_STR_Video)
