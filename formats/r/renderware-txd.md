---
id: renderware-txd
name: "RenderWare TXD"
also_known_as: []
kinds: ["texture"]
extensions: ["txd", "txd_tex"]
mime_types: []
platforms: []
developers: []
first_released: "~2001"
date_basis: "estimate, with a sourced limit of >=1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["renderwareTexture"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# RenderWare TXD

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture: first picture; DXT1, DXT3, palette and 32-bit kinds, others refused |
| gameextractor | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/RenderWare>

## Samples

- [dexvert samples: renderwareTexture](https://sembiance.com/fileFormatSamples/image/renderwareTexture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/RenderWare>
- [ffmpeg: `libavcodec/txd.c` line 73](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/txd.c#L73)
- [dexvert: `src/format/image/renderwareTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/renderwareTexture.js)
