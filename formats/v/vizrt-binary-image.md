---
id: vizrt-binary-image
name: "Vizrt Binary Image (VBN)"
also_known_as: ["VBN"]
kinds: ["raster"]
extensions: ["vbn"]
mime_types: []
platforms: []
developers: ["Vizrt"]
first_released: "~2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# Vizrt Binary Image (VBN)

Pictures for the television graphics programs of Vizrt.

## How to recognise it

Files start with `1E F1 0D 90`. The version follows: 3 and 4, as 4 bytes each.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 3.4 | not found | The only version FFmpeg knows | [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vbn.h) |

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | reads and writes; RGB and RGBA, unpacked or as DXT1 or DXT5; other kinds are refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://ffmpeg.org/general.html>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From FFmpeg's source. Numbers are 4 bytes, low byte first.

- The header is 192 bytes long. After the signature and version come width, height, the number of channels, the packing, the kind of pixel, the number of mipmaps and the size of the data.
- The packing can be none, DXT1 or DXT5. The numbers for two more kinds, LZ and LZW, are known, but not how they work.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ffmpeg: `libavcodec/vbndec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vbndec.c)
- [FFmpeg: `libavcodec/vbn.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/vbn.h)
