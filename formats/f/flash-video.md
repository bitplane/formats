---
id: flash-video
name: "Flash Video (FLV)"
also_known_as: ["FLV", "KUX"]
kinds: ["video"]
extensions: ["flv", "kux"]
mime_types: ["video/x-flv"]
platforms: ["Flash Player"]
developers: ["Macromedia", "Adobe"]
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

# Flash Video (FLV)

The film format of Flash, used by nearly all video sites of the years after 2005. It is a simple row of pieces with pictures, sound and data for scripts.

## How to recognise it

`FLV` and the byte 1 at the start. KUX files start with `KDK`, 0, 0.

## Versions and variants

- KUX by the video site Youku: an FLV file starts at 0xE40000. What is in front of it is partly locked and not known
- Enhanced FLV: newer packings such as H.265 and AV1 with names of 4 letters
- F4V is another format, see [MP4 and the ISO base media format](../m/mp4-iso-media.md)

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it, and also plays KUX |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Adobe, [Video File Format Specification, version 10.1](https://github.com/veovera/enhanced-rtmp/blob/e66a44690e4e33cc76a149ad79497608ca43ed27/docs/legacy/video-file-format-v10-1-spec.pdf): official description, in the collection of the Enhanced RTMP project
- FFmpeg, [`flvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/flvdec.c): reader, also for KUX
- PNGCrushCS, [notes on KUX](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Kux/FORMAT.md): description
- [Enhanced RTMP, version 2](https://github.com/veovera/enhanced-rtmp/blob/e66a44690e4e33cc76a149ad79497608ca43ed27/docs/enhanced/enhanced-rtmp-v2.md): official description of the newer packings

## Samples

None recorded yet.

## Original software

- Adobe Flash

## Related formats

- [SWF](../s/swf.md) can hold the same pictures
- [Sorenson Spark](../s/sorenson-spark.md), [On2 VP6](../v/vp6-video.md) and [H.264](../h/h264-video.md), codes of the pictures

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 3 | `FLV` |
| 3 | 1 | version, 1 |
| 4 | 1 | bit 2 sound, bit 0 pictures |
| 5 | 4 | place of the data, 9 |
| 9 | 4 | 0 |

**Piece:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | kind: 8 sound, 9 picture, 18 script data. Bit 5 marks locked data |
| 1 | 3 | size of the data |
| 4 | 3 | time in milliseconds, lower 24 bits |
| 7 | 1 | time, upper 8 bits |
| 8 | 3 | 0 |
| 11 | | data |
| | 4 | size of the piece with its head (11 + size of the data) |

**Picture:** the first byte has in the upper 4 bits 1 key picture, 2 other picture, 3 other picture that can be left out, 5 command. The lower 4 bits are the packing:

| Packing | Meaning |
| --- | --- |
| 2 | Sorenson H.263 |
| 3, 6 | Screen video, version 1 and 2 |
| 4 | VP6. One byte follows with columns and rows (4 bits each) that are cut off |
| 5 | VP6 with a second picture for transparency. The same byte, then the size of the first picture (3) |
| 7 | H.264. Then come 0 settings, 1 picture or 2 end (1), and the time by which it is shown later (3, with sign) |

In Enhanced FLV bit 7 of the first byte is 1, bits 4 to 6 are the kind of picture as above, the lower 4 bits are the kind of the packet, and 4 letters with the name of the packing follow (`avc1`, `hvc1`, `vvc1`, `vp08`, `vp09`, `av01`).

| Packet | Meaning |
| --- | --- |
| 0 | settings |
| 1 | picture. For `avc1`, `hvc1` and `vvc1` the shift of the time (3, with sign) stands in front |
| 2 | end |
| 3 | picture without this shift |
| 4 | facts, for example about brightness |
| 5 | settings in the form of a transport stream |
| 6 | several tracks in one piece |
| 7 | an addition stands in front: its size − 1 (1; if that gives 256, the size − 1 follows again with 2 bytes), data, then its kind and the true kind of the packet (4 bits each) |

**Sound:** upper 4 bits of the first byte: packing (0, 3 plain, 1 ADPCM, 2 MP3, 4 to 6 Nellymoser, 9 a name of 4 letters follows as with the pictures, 10 AAC, 11 Speex), then 2 bits for the speed (5.5, 11, 22 or 44 kHz), 1 bit for 16 bits, 1 bit for two channels.

**Script data** is a name (`onMetaData`) and a list in the form AMF0, with width, height, length and pictures in a second.

In KUX the place of the data in the FLV head counts from the start of the whole file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Video File Format Specification, version 10.1](https://github.com/veovera/enhanced-rtmp/blob/e66a44690e4e33cc76a149ad79497608ca43ed27/docs/legacy/video-file-format-v10-1-spec.pdf)
- [`flvdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/flvdec.c)
- [notes on KUX](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Kux/FORMAT.md)
- [Enhanced RTMP, version 2](https://github.com/veovera/enhanced-rtmp/blob/e66a44690e4e33cc76a149ad79497608ca43ed27/docs/enhanced/enhanced-rtmp-v2.md)
