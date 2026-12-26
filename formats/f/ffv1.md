---
id: ffv1
name: "FFV1"
also_known_as: ["FF Video 1"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["any"]
developers: ["Michael Niedermayer", "IETF"]
first_released: "2003"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/FFV1)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# FFV1

A codec that keeps every pixel exact and packs well. Archives use it to store films and video. Its description is an open document of the IETF. The stream lies mostly in Matroska and AVI files.

## How to recognise it

| Container | Name of the codec |
|---|---|
| AVI | `FFV1` |
| Matroska | `V_FFV1` |

The frames have no mark. They are packed from the first bit on.

## Versions and variants

| Version | Meaning |
|---|---|
| 0, 1 | settings in each key frame |
| 2 | experiment, not for use |
| 3 | settings once in the head of the container; slices, checksums |
| 4 | not in the RFC; FFmpeg already has code for it, also for raw pictures of cameras |

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ffv1dec.c) (C) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 9043](https://www.rfc-editor.org/rfc/rfc9043): official description of versions 0, 1 and 3, free
- [ffv1dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ffv1dec.c) and [ffv1_parse.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ffv1_parse.c) of FFmpeg

## Samples

None recorded yet.

## Original software

FFmpeg.

## Related formats

- [Matroska and WebM](../m/matroska.md), [Audio Video Interleave (AVI)](../a/audio-video-interleave.md), [NUT container](../n/nut-container.md) and [QuickTime movie (MOV)](../q/quicktime-movie.md), where these streams lie
- [Huffyuv](../h/huffyuv.md), [Lagarith Lossless Codec](../l/lagarith.md) and [Ut Video](../u/ut-video.md), other exact codecs

## Technical specification

### Where the settings lie

In versions 0 and 1 they stand in each key frame after the first bit. In version 3 they lie in the container, with a checksum of 4 bytes at the end:

| Container | Place |
|---|---|
| AVI | after the picture head of the stream |
| MP4, QuickTime | box `glbl` |
| Matroska | `CodecPrivate` |
| NUT | `codec_specific_data` |

### Settings

They are packed with a range coder, in this order:

| Name | Meaning |
|---|---|
| version | 0, 1 or 3; version 3 has a second number after it, 4 or more |
| coder_type | 0 = Golomb-Rice codes, 1 = range coder, 2 = range coder with its own table |
| state_transition_delta | the table for type 2, 255 steps |
| colorspace_type | 0 = YCbCr, 1 = RGB |
| bits_per_raw_sample | bits per value, from version 1 on; 0 stands for 8 |
| chroma_planes | 1 = there are colour planes |
| log2_h_chroma_subsample, log2_v_chroma_subsample | how much smaller the colour planes are |
| extra_plane | 1 = there is transparency |
| num_h_slices, num_v_slices | slices across and down, less one; version 3 |
| quant_table_set_count | number of table sets; version 3 |
| quant_table_set | the tables that make classes out of differences |
| initial_state_delta | start values of the range coder; version 3 |
| ec | 1 = checksum in each slice; version 3 |
| intra | 1 = every frame is a key frame; version 3 |

### Frame

A frame starts with one bit: 1 = key frame. After that it has slices. In version 3 a slice starts with its place and size, the table sets it uses, the order of the half pictures (0 unknown, 1 upper first, 2 lower first, 3 no half pictures) and the shape of the pixels. It ends with its length in 3 bytes and, if `ec` is set, a status byte and a checksum of 4 bytes. So a reader can find the slices from the end of the frame and skip broken ones.

### Values

Each value is predicted as the middle one of left, above, and left + above − above left. The difference is packed. Which statistics are used for it depends on up to five differences between the values around it. The statistics go on from frame to frame until the next key frame.

YCbCr is stored plane by plane. RGB is stored line by line: from red, green and blue come three values that need no rounding, as in the exact way of JPEG 2000:

- Cb = blue − green
- Cr = red − green
- Y = green + (Cb + Cr) / 4, rounded down

## Open questions and notes

- With RGB of 9 to 15 bits and no transparency, blue and green swap their places. The RFC says that all programs known at the time did so, and makes it a rule.
- Still to find: version 4

## Sources

- [RFC 9043](https://www.rfc-editor.org/rfc/rfc9043)
- [ffv1dec.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ffv1dec.c)
- [ffv1_parse.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ffv1_parse.c)
