---
id: quicktime-animation
name: "QuickTime Animation"
also_known_as: ["QuickTime RLE", "QTRLE", "Apple Animation"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Apple"]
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
needs: ["samples", "date", "documentation", "specification"]
---

# QuickTime Animation

Apple's codec for drawn pictures and pictures with see-through parts. It keeps every pixel exact: lines are packed as runs, and parts that didn't change are skipped. The stream lies in QuickTime files.

## How to recognise it

In QuickTime files the codec is `rle ` with a blank at the end. A frame begins with its own length, high byte first, and then two bytes of flags that are 0 or 8.

## Versions and variants

| Bits per pixel | Colours |
|---|---|
| 1, 2, 4, 8 | numbers into a palette |
| 16 | 5 bits each for red, green and blue |
| 24 | red, green, blue |
| 32 | transparency, red, green, blue |
| 33, 34, 36, 40 | as 1, 2, 4 and 8, in gray |

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/qtrle.c) (C) | reads and writes it |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-qt/src/codecs/rle.rs) (Rust) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [qtrle.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/qtrle.c) of FFmpeg
- [rle.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-qt/src/codecs/rle.rs) of NihAV

## Samples

None recorded yet.

## Original software

Apple QuickTime.

## Related formats

- [QuickTime movie (MOV)](../q/quicktime-movie.md), where these streams lie
- [Apple Video (RPZA)](../a/apple-video-rpza.md), another early codec of QuickTime
- [Microsoft RLE video](../m/microsoft-rle-video.md), the run-length codec of Windows

## Technical specification

All numbers have the high byte first.

### Frame head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the frame; the upper 2 bits don't count |
| 4 | 2 | flags; 8 = only some lines follow |
| 6 | 2 | first line, only with flag 8 |
| 8 | 2 | unknown, only with flag 8 |
| 10 | 2 | number of lines, only with flag 8 |
| 12 | 2 | unknown, only with flag 8 |

Without the flag all lines follow from byte 6 on. The first line is the top one. A frame shorter than 8 bytes changes nothing.

### A line with 2 bits per pixel or more

A line begins with a skip byte. One less than its value is the number of units that stay as they were. Then come signed code bytes:

| Code | Meaning |
|---|---|
| 1 to 127 | as many units follow |
| 0 | another skip byte follows |
| −1 | end of the line |
| −2 to −128 | one unit follows; repeat it as many times |

A unit is one pixel with 16, 24 or 32 bits. With 2, 4 and 8 bits it is 4 bytes, that is 16, 8 or 4 pixels, the highest bits first. NihAV ends the frame at a skip byte of 0.

### 1 bit per pixel

A unit is 2 bytes or 16 pixels, the highest bit first. Here every code byte has a skip byte before it. The top bit of the skip byte starts a new line; the first pair also has it. The lower bits are the number of units to skip. The code 0 ends the frame. Other codes work as above.

## Open questions and notes

- NihAV uses only the lower 5 bits as the skip in the 1-bit form; FFmpeg uses 7.
- Still to find: the unknown numbers in the frame head

## Sources

- Date: no source
- [qtrle.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/qtrle.c)
- [rle.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-qt/src/codecs/rle.rs)
