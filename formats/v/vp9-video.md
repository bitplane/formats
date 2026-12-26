---
id: vp9-video
name: "VP9"
also_known_as: []
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["any"]
developers: ["Google"]
first_released: "2013"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/VP9); 2013-06-17"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# VP9

The follower of [VP8](../v/vp8-video.md), used by YouTube and in WebM files. It has larger blocks, more bits and tiles. [AV1](../a/av1-video.md) grew out of it.

## How to recognise it

The first two bits of a frame are 10. In key frames the bytes 49 83 42 follow the first byte (in profiles 0 to 2).

| Container | Code |
|---|---|
| Matroska, WebM | `V_VP9` |
| MP4, QuickTime | `vp09` |
| AVI | `VP90` |

These are the codes that FFmpeg knows.

## Versions and variants

| Profile | Bits | Colour |
|---|---|---|
| 0 | 8 | 4:2:0 |
| 1 | 8 | 4:2:2, 4:4:0, 4:4:4, RGB |
| 2 | 10 or 12 | 4:2:0 |
| 3 | 10 or 12 | as in profile 1 |

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp9.c) (C) | reads it; writes it with libvpx |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VP9 Bitstream & Decoding Process Specification](https://storage.googleapis.com/downloads.webmproject.org/docs/vp9/vp9-bitstream-specification-v0.7-20170222-draft.pdf), draft 0.7: the full description, free
- [vp9.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp9.c) and [vp9_superframe_split.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bsf/vp9_superframe_split.c) of FFmpeg

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [VP8](../v/vp8-video.md), the forerunner
- [AV1 video](../a/av1-video.md), the follower
- [Matroska and WebM](../m/matroska.md) and [IAVF video](../i/iavf-video.md), containers for it

## Technical specification

All fields have the highest bit first. A frame has a plain head, a second head in an arithmetic code, and tiles.

### Plain head

| Bits | Meaning |
|---|---|
| 2 | 2 |
| 1, 1 | profile, low bit first |
| 1 | 0, only in profile 3 |
| 1 | show an old frame again: 3 bits with its number follow, and nothing else |
| 1 | 0 = key frame |
| 1 | show this frame |
| 1 | the frame can be read even if older ones are lost |

A key frame goes on with 49 83 42, the colour, the size and the size to show. It replaces all eight stored frames.

Other frames say which of the eight stored frames they replace. They choose up to three of them to take from. Their size is written out or is that of one of these three. A frame that is not shown can also be coded without others.

Then follow for all frames the settings of the edge filter, the quantizer (8 bits; 0 without differences = without loss), up to eight segments with their own values, the number of tiles, and the size of the second head in 16 bits.

| Bits | Colour |
|---|---|
| 1 | 0 = 10 bits, 1 = 12 bits; only in profiles 2 and 3 |
| 3 | 0 = not given, 1 = BT.601, 2 = BT.709, 3 = SMPTE 170, 4 = SMPTE 240, 5 = BT.2020, 7 = RGB |
| 1 | 0 = narrow range, 1 = full range; not with RGB |
| 1, 1, 1 | colour halved in width, halved in height, then 0; only in profiles 1 and 3. With RGB only the last bit |

| Bits | Size |
|---|---|
| 16, 16 | width − 1 and height − 1 |
| 1 | a size to show follows: 16 and 16 bits, also less 1 |

### Tiles

A tile is 4 to 64 super blocks wide; there are 1, 2 or 4 rows of tiles. Before each tile but the last stands its size in 32 bits, high byte first.

A super block has 64 × 64 pixels. It is kept whole, halved or cut in four, again and again down to 4 × 4. Transforms have 4 × 4 to 32 × 32 values. A block is guessed from its neighbours in ten ways, or comes from one or two old frames with vectors of up to an eighth of a pixel.

### Several frames in one chunk

A frame that is not shown is packed together with a later one. The chunk then ends with an index:

| Size | Meaning |
|---|---|
| 1 | bits 7–5: 110; bits 4–3: bytes per size, less 1; bits 2–0: number of frames, less 1 |
| … | the size of each frame |
| 1 | the first byte again |

The frames themselves stand one after the other from the start of the chunk.

## Open questions and notes

- FFmpeg reads the sizes in the index with the low byte first. The specification doesn't say it in the table.
- No reader that is independent of FFmpeg was compared, but the specification was.

## Sources

- [VP9 Bitstream & Decoding Process Specification](https://storage.googleapis.com/downloads.webmproject.org/docs/vp9/vp9-bitstream-specification-v0.7-20170222-draft.pdf)
- [vp9.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vp9.c)
- [vp9_superframe_split.c](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bsf/vp9_superframe_split.c)
