---
id: xbox-xmv
name: "Xbox XMV film"
also_known_as: ["XMV"]
kinds: ["video"]
extensions: ["xmv", "fmv", "pss"]
mime_types: []
platforms: ["Xbox"]
developers: ["Microsoft"]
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
needs: ["date", "original software"]
---

# Xbox XMV film

A film format for games on the first Xbox. The pictures are packed in Windows Media Video 8 with the bytes turned around.

## How to recognise it

The letters `xobX` at 12 and a number from 1 to 4 at 16. Games also use other file endings such as `.fmv` and `.pss`.

## Versions and variants

- Versions 2 and 4 were seen

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`xmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/xmv.c): reader
- PNGCrushCS, [notes on XMV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Xmv/SPEC.md): description

## Samples

- FFmpeg's sample collection, [`game-formats/xmv`](https://samples.ffmpeg.org/game-formats/xmv/)

## Original software

Not found. The tool that makes these films belonged to Microsoft's development kit for the Xbox, which was not sold to the public. No published copy of it was found on archive.org.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size of the second packet |
| 4 | 4 | size of this head and the first packet |
| 8 | 4 | size of the largest packet |
| 12 | 4 | `xobX` |
| 16 | 4 | version |
| 20 | 4 | width |
| 24 | 4 | height |
| 28 | 4 | length in milliseconds |
| 32 | 2 | number n of sound tracks |
| 34 | 2 | unknown |
| 36 | 12 × n | sound tracks |

**Sound track:** packing (2, as in WAV files: 1 plain, 0x69 Xbox ADPCM), channels (2), samples in a second (4), bits of a sample (2), flags (2). The flags 1, 2 and 4 mark the three parts of a sound with 5.1 channels.

The first packet follows at once. **Packet:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size of the next packet, 0 at the end |
| 4 | 4 | bits 0–22 size of the pictures, bits 23–30 number of pictures, bit 31 four more bytes with settings follow |
| 8 | 4 | unknown |
| 12 | 4 × n | bits 0–22: size of the sound of each track |
| 12 + 4 × n | | pictures, then the sound of each track |

- The size of the pictures is 4 bytes too large for each sound track. FFmpeg takes 4 × n off
- If a track after the first one has the size 0, the size of the track before is used
- If the number of pictures is 0, there is only sound. Without a sound track one picture is read all the same

**Settings** (4 bytes, in front of the first picture if bit 31 is set): bits 0 to 5 are switches of Windows Media Video 8: quarter pixels, smoothing of edges, transform sizes, a second kind of key pictures, vectors from the top left, tables for each part. Bits 6 to 8 are the number of slices.

**Picture:** a number (4). Its lower 17 bits × 4 + 4 are the size of the data, and the upper 15 bits the time since the last picture in milliseconds. The data is WMV 8 (`WMV2`). Its bytes have to be turned around in each group of 4.

**Sound.** The sound of a track is cut into as many slices as there are pictures. A slice is size / number, rounded down to a multiple of 36 × channels. The last one has the rest.

## Open questions and notes

- The author of FFmpeg's reader isn't sure about the 4 extra bytes, but the sound is right with this rule.

## Sources

- Date: no source
- [`xmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/xmv.c)
- [notes on XMV](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Xmv/SPEC.md)
