---
id: mjpeg-video
name: "Motion JPEG"
also_known_as: ["M-JPEG", "MJPEG"]
kinds: ["video"]
extensions: ["mjpg", "mjpeg"]
mime_types: []
platforms: ["any"]
developers: []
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

# Motion JPEG

Video in which each picture, or each field, is a [JPEG](../j/jpeg.md) picture of its own. There is no single standard, so the way it is packed differs.

## How to recognise it

Each frame begins with FF D8, as every JPEG file, but not in Apple's format B, where `mjpg` stands at offset 4.

| Container | Code |
|---|---|
| AVI | `MJPG`; also `AVI1`, `AVI2`, `JPGL`, `IJPG`, `ACDV`, `QIVG`, `SLMJ`, `CJPG`, `MVJP`, `MTSJ`, `ZJPG` and others |
| QuickTime | `mjpa` (format A), `mjpb` (format B), `jpeg`; `AVDJ`, `AVRn` (Avid), `dmb1` |
| Matroska | `V_MJPEG` |

These are the codes that FFmpeg knows. The endings `mjpg` and `mjpeg` are for bare streams of JPEG pictures.

## Versions and variants

- **Plain:** one JPEG picture in each chunk.
- **Interlaced:** two JPEG pictures in each chunk, one for each field.
- **Format A of QuickTime:** full JPEG pictures with an APP1 marker that holds sizes and places.
- **Format B of QuickTime:** a head in place of the markers.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegdec.c) (C) | reads all forms; writes the plain one |
| [NihAV](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-commonfmt/src/codecs/jpeg.rs) (Rust) | reads the plain form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Video sample data](https://developer.apple.com/documentation/quicktime-file-format/video_sample_data), in the QuickTime File Format of Apple: formats A and B
- [mjpegdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegdec.c) and [mjpegbdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegbdec.c) of FFmpeg
- [jpeg.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-commonfmt/src/codecs/jpeg.rs) of NihAV

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md), the code of each picture
- [SMJPEG](../s/smjpeg.md) and [Ingenient MJPEG](../i/ingenient-mjpeg.md), containers for such streams
- [MJ2](../m/mj2.md), the same idea with JPEG 2000
- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) and [QuickTime movie (MOV)](../q/quicktime-movie.md), where most streams lie
- [Lossless JPEG (original)](../l/lossless-jpeg.md), which some codecs use for each picture

## Technical specification

### Missing tables

Many streams leave out the Huffman tables. Then the reader takes those that the JPEG standard gives as examples. Both readers do so.

### Fields

If the video is interlaced, a chunk has two JPEG pictures, each with every second line. In AVI files an APP0 marker can say more:

| Size | Meaning |
|---|---|
| 4 | `AVI1` |
| 1 | which field this is (its polarity) |
| 1 | 0 |
| 4 | size of the field |
| 4 | size of the field without padding |

FFmpeg reads only the first of these fields and doesn't use it; the others are named in its source.

### Formats A and B

In format A the APP1 marker holds these fields, in format B they stand at the start of each field, without a marker. Each has 32 bits, high byte first. Offsets count from the start of the field.

| Offset in format B | Meaning |
|---|---|
| 0 | 0 |
| 4 | `mjpg` |
| 8 | size of the field |
| 12 | size with padding |
| 16 | offset of the next field; 0 in the last |
| 20 | offset of the quantizer tables; 0 = take those of the sample description |
| 24 | offset of the Huffman tables; 0 = the same |
| 28 | offset of the start of frame |
| 32 | offset of the start of scan |
| 36 | offset of the data |

The last two were added later: older files have 0 there in format B, and nothing in format A. The head of format B is filled up to a multiple of 16 bytes.

In format B the parts have no FF markers and begin with their length. The packed data have no 00 after a byte FF.

### Oddities

- Pictures with the comment `Intel(R) JPEG Library, version 1` or `Metasoft MJPEG Codec` can be stored upside down.
- Pictures of Avid have a comment that begins with `AVID`.

## Open questions and notes

- NihAV has no code for formats A and B, so they were compared only between Apple's description and FFmpeg.
- Still to find: samples of formats A and B

## Sources

- Date: no source
- [Video sample data](https://developer.apple.com/documentation/quicktime-file-format/video_sample_data)
- [mjpegdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegdec.c)
- [mjpegbdec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/mjpegbdec.c)
- [jpeg.rs](https://github.com/Pheo/nihav/blob/635e417065c8dee4e7cab8dc51ab597ae57f9345/nihav-commonfmt/src/codecs/jpeg.rs)
