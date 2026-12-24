---
id: igcodec
name: "IgCodec (IGC1 to IGC4)"
also_known_as: ["IGC1", "IGC2", "IGC3", "IGC4"]
kinds: ["video"]
extensions: ["avi"]
mime_types: []
platforms: ["Windows"]
developers: ["x-row"]
first_released: "2009"
date_basis: "sourced: the date of version 1.00 in the description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "official document"]
---

# IgCodec (IGC1 to IGC4)

A simple packing for recordings of the screen. Two pixels that didn't change take one byte before the last step of packing.

## How to recognise it

The packing `IGC1`, `IGC2`, `IGC3` or `IGC4` in an AVI file, also in small letters.

## Versions and variants

- `IGC1`, `IGC2`: FastLZ
- `IGC3`, `IGC4`: zlib

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads and writes the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [IgCodec](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/IgCodec/SPEC.md): description

## Samples

None recorded yet.

## Original software

- IgCodec 1.00

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) is the file around it

## Technical specification

A picture is one block of FastLZ or one zlib stream without any head. Unpacked, it has something for each two pixels, row by row, mostly from the bottom row up:

- 0: both pixels stay as in the last picture. Before the first one all are 0.
- U (1, never 0), Y of the first pixel (1), V (1), Y of the second pixel (1)

To colours, with the results cut to 1 to 255:

```
red   = (Y × 65536 + (V − 128) × 91880) >> 16
green = (Y × 65536 − (U − 128) × 22544 − (V − 128) × 46791) >> 16
blue  = (Y × 65536 + (U − 128) × 116128) >> 16
```

**FastLZ, second kind** (upper 3 bits of the first byte 1, the other 5 as below with a kind of 0): a byte c. Below 32: c + 1 plain bytes. Otherwise a copy: length (c >> 5) − 1, distance (c & 31) × 256. If the length is 6, bytes are added to it up to and including the first one below 255. Then a byte is added to the distance. If this byte is 255 and c & 31 is 31, the distance is 8191 + the next two bytes, high byte first. Copy length + 3 bytes from distance + 1 back.

## Open questions and notes

- A zlib stream can be cut off. The maker's program then takes the rest from what the picture before has left.

## Sources

- Date: the description names version 1.00 of 2009
- [IgCodec](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/IgCodec/SPEC.md)
