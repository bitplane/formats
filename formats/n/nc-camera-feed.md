---
id: nc-camera-feed
name: "NC camera feed"
also_known_as: []
kinds: ["video"]
extensions: ["v"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["specification", "samples"]
---

# NC camera feed

Video from a camera, stored as a chain of small packets with MPEG-4 pictures. FFmpeg reads it under the name "NC camera feed". Which camera writes it was not found.

## How to recognise it

The file starts with the bytes `00 00 01 A5`. The same four bytes stand 16 bytes plus the size of the first packet further on. The size is in bytes 5 and 6.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/ncdec.c) (C) | reads the packets and decodes the video |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/NcVideo/NcVideoContainer.cs) (C#, mostly AI-written) | reads the packets. Its notes say that it was compared with FFmpeg's reader |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FFmpeg: `ncdec.c`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/ncdec.c)
- [PNGCrushCS: `NcVideoContainer.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/NcVideo/NcVideoContainer.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

There is no file header. The file is a chain of packets.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `00 00 01 A5` |
| 4 | 1 | not known |
| 5 | 2 | size of the data, low byte first |
| 7 | 9 | not known |
| 16 | size | video data, MPEG-4 Part 2 |

- A packet can have the size 0. It has no data.
- FFmpeg looks for the next `00 00 01 A5` after each packet, so other bytes between packets do no harm.
- There is no size of the picture outside the MPEG-4 data.
- FFmpeg counts time in hundredths of a second but reads no time from the packets.

## Open questions and notes

- `00 00 01` is also the start of a mark inside MPEG-4 data. `00 00 01 A5` may be meant to look like one.
- Still to find: the camera and the maker behind the name NC
- Still to find: meaning of the other header bytes

## Sources

- Date: no source
- [FFmpeg: `ncdec.c`](https://github.com/FFmpeg/FFmpeg/blob/be264a6faeff209d9492a767c0969e88e78baa40/libavformat/ncdec.c)
- [PNGCrushCS: `NcVideoContainer.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/NcVideo/NcVideoContainer.cs)
