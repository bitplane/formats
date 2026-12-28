---
id: ajpg-camera-video
name: "AJPG camera video"
also_known_as: ["AJPG", "EPJPGBYR"]
kinds: ["video", "camera raw"]
extensions: ["avi"]
mime_types: []
platforms: ["Windows"]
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
needs: ["date", "developer", "documentation", "original software"]
---

# AJPG camera video

Films of simple digital cameras in AVI files. Each picture is a JPEG, but it holds the raw colours of the sensor in four parts, and important pieces of a normal JPEG are missing. Usual programs show nothing or nonsense.

## How to recognise it

The packing `AJPG` in an AVI file, and `EPJPGBYR` in the pictures.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads and writes the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [AJPG camera Motion JPEG](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/ajpg-spec.md): description

## Samples

- FFmpeg's sample collection, [`AJPG`](https://samples.ffmpeg.org/V-codecs/AJPG/)

## Original software

Not found. The maker's decoder for Windows is `aoxdxipl.ax`, "Aox Video Decompressor", says the description linked above. archive.org was searched for it and for the name AJPG.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) is the file around it

## Technical specification

**Picture:** 12 bytes with the low byte first, then a JPEG without an end mark.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | size of this head, 12 |
| 2 | 2 | 3 at 640 × 480, 1 at 320 × 240 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | unknown, 0 or 8 |

The JPEG has the marks SOI, APP1 with `EPJPGBYR`, DQT, SOF0, APP2 with `JPGBYR` and counters, SOS, data. After the data comes filling and rest that has no use.

1. There are no Huffman tables. All blocks use the standard ones for brightness (tables K.3 and K.5 of ITU-T T.81).
2. SOF0 tells the full size and four parts with 2 × 2 blocks each. Each part has half the width and half the height.
3. The parts are the four places of each square of 2 × 2 pixels: top left, top right, bottom left, bottom right. Their colours are blue, green, green, red.
4. The two green parts use the quantization table 0. The last part uses the one of the first part.
5. The data ends at the first mark that isn't a restart mark.

The missing colours of each pixel are then worked out from the pixels around it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [AJPG camera Motion JPEG](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/ajpg-spec.md)
