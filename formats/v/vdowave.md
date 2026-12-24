---
id: vdowave
name: "VDOWave (VDOM, VDOW)"
also_known_as: ["VDOM", "VDOW", "VDOLive"]
kinds: ["video"]
extensions: ["avi", "vdo"]
mime_types: []
platforms: ["Windows"]
developers: ["VDOnet"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "official document", "reverse engineering"]
---

# VDOWave (VDOM, VDOW)

Films for slow connections by VDOnet, a rival of RealVideo. Only the outer layer of the pictures is known.

## How to recognise it

The packing `VDOM` (version 2) or `VDOW` (version 3) in an AVI file.

## Versions and variants

- VDOWave 2.0 with a fixed amount of data, 3.0 with several levels of quality in one file

## What opens it

| Program | What it does |
|---|---|
| Windows with the makers' drivers (`vdowave.drv`, `vdo32_30.drv`) | plays it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [notes on VDOWave](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/codec-investigations.md): description of the outer layer

## Samples

- FFmpeg's sample collection, [`VDOM`](https://samples.ffmpeg.org/V-codecs/VDOM/) and [`VDOW`](https://samples.ffmpeg.org/V-codecs/VDOW/)

## Original software

None recorded yet.

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) is the file around it

## Technical specification

A picture starts with a byte m. From 3 to 14 it is followed by m − 2 parts. Each is a size (2, low byte first) and as many bytes. A size of 0 means that the part before counts again. The files seen have m = 3 (`VDOM`) and m = 8 (`VDOW`). The player takes one of the parts, by the quality that is wanted.

The first byte of a part is its kind: 0x00, 0x10 and 0x80 have been seen. A part of the single byte 0x80 shows the last picture again.

How the pictures in the parts are packed isn't known.

## Open questions and notes

- This rests on one description. No open reader was found in repositories or with a web search.

## Sources

- Date: no source
- [notes on VDOWave](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/codec-investigations.md)
