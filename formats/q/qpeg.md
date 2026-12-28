---
id: qpeg
name: "QPEG video"
also_known_as: ["Q1.0", "Q1.1", "DVC"]
kinds: ["video"]
extensions: ["avi", "dvc"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Q-Team"]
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
needs: ["date", "original software", "specification"]
---

# QPEG video

A way of packing video with 256 colours, made of runs, skipped pixels and moved blocks. It is known from AVI files. DVC files of the Q-Team have the same video, but how these files are built isn't described anywhere that was found.

## How to recognise it

In an AVI file the four letters for the kind of video are `QPEG`, `Q1.0` or `Q1.1`.

## Versions and variants

None recorded. The readers treat the three names alike.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | shows and converts the video in AVI files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=QPEG), after a text by Mike Melanson and Konstantin Shishkov
- FFmpeg: [reader](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/qpeg.c)

## Samples

- FFmpeg's sample collection, [`QPEG`](https://samples.ffmpeg.org/V-codecs/QPEG/): AVI files
- [dexvert samples: qpegDVC](https://sembiance.com/fileFormatSamples/video/qpegDVC/): DVC files

## Original software

The program was not found. The Internet Archive was searched by the name QPEG, and a web search was made. The site of the Q-Team refuses automated readers. The copies of QPEG on the Internet Archive, such as [1.3n](https://archive.org/details/QPEG13N_ZIP) of 1994, are a viewer for still pictures. Whether it has to do with this video is not known.

## Related formats

None known.

## Technical specification

The palette is that of the AVI file. The **bottom row comes first**, and each row goes from left to right. Runs and copies go on in the next row.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the frame with these 4 bytes |
| 4 | 128 | table of colours |
| 132 | 1 | 0xE0 |
| 133 | 1 | kind: 0x10 whole picture, 0 changes, any other number changes with moved blocks |
| 134 | | codes |

In the numbers below that are made of several bytes the high byte comes first.

**Whole picture**

| Code | Bytes after it | Meaning |
|---|---|---|
| 0x00–0x7F | | code + 1 pixels follow |
| 0x80–0xBF | 1 | (code − 0x80) × 256 + byte + 1 pixels follow |
| 0xC0–0xDF | 2 | (code − 0xC0) × 65536 + number + 1 pixels follow |
| 0xE0–0xEF | | run of code − 0xE0 + 2 pixels, then the colour |
| 0xF0–0xF7 | 1 | run of (code − 0xF0) × 256 + byte + 2 pixels, then the colour |
| 0xF8–0xFB, 0xFD–0xFF | 2 | run of (code − 0xF8) × 65536 + number + 2 pixels, then the colour |
| 0xFC | | end |

**Changes.** The last picture stays, and the codes change it:

| Code | Meaning |
|---|---|
| 0x00 | skip one pixel |
| 0x01–0x7F | one pixel. Its colour is entry number code of the table at offset 4 |
| 0x80 | skip the next byte + 64 pixels |
| 0x81 | skip the next byte + 320 pixels |
| 0x82–0xBF | skip code − 0x80 pixels |
| 0xC0–0xDF | code − 0xC0 + 1 pixels follow |
| 0xE0 | end |
| 0xE1–0xFF | run of code − 0xE0 + 1 pixels, the colour follows |

**Moved blocks.** If the kind isn't 0, the codes 0xF0 to 0xFF have another meaning. With kind 1 a byte follows them, and a block is copied from the last picture. The code tells the size of the block:

| Code | Width × height | Code | Width × height |
|---|---|---|---|
| 0xF0 | 0 × 0 | 0xF8 | 8 × 16 |
| 0xF1 | 32 × 32 | 0xF9 | 16 × 8 |
| 0xF2 | 24 × 32 | 0xFA | 32 × 24 |
| 0xF3 | 8 × 32 | 0xFB | 32 × 8 |
| 0xF4 | 24 × 24 | 0xFC | 8 × 8 |
| 0xF5 | 16 × 16 | 0xFD | 16 × 24 |
| 0xF6 | 32 × 16 | 0xFE | 24 × 16 |
| 0xF7 | 16 × 32 | 0xFF | 4 × 4 |

The block has its lower left corner at the current pixel. The byte says where it comes from: x in the upper half and y in the lower one, both from −8 to 7. A positive x is further right, a positive y further up. The current pixel doesn't move on, the codes after it say what happens to the pixels there. With kinds other than 0 and 1 the codes 0xF0 to 0xFF are passed over, and no byte belongs to them.

## Open questions and notes

- The description has code − 0xC0 and code − 0xE0 pixels for the two last codes of the changes. FFmpeg takes one more for both.
- FFmpeg and the description share an author, so this is close to resting on one reader.

## Sources

- Date: no source
- [description](https://wiki.multimedia.cx/index.php?title=QPEG)
- [reader](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/qpeg.c)
