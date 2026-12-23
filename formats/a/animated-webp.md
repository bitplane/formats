---
id: animated-webp
name: "Animated WebP"
also_known_as: []
kinds: ["animation"]
extensions: ["webp"]
mime_types: []
platforms: []
developers: ["Google"]
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Animated WebP

[WebP](../w/webp.md) files with several frames, a replacement for animated GIF. The file type is the same as for still pictures.

## How to recognise it

A WebP file (`RIFF`, four bytes of length, `WEBP`) whose first chunk is `VP8X` with the animation flag set, followed by an `ANIM` chunk.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Extended file format | 3 October 2011 | Adds animation, transparency and metadata to WebP | [Wikipedia](https://en.wikipedia.org/wiki/WebP) |
| RFC 9649 | November 2024 | Formal specification | [RFC 9649](https://www.rfc-editor.org/rfc/rfc9649.txt) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes, with conditions |
| image-rs | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 9649: WebP Image Format](https://www.rfc-editor.org/rfc/rfc9649.txt), section 2.7.1.1 covers animation

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [WebP](../w/webp.md): the format itself
- [GIF](../g/gif.md): what it is meant to replace

## Technical specification

From RFC 9649. The `ANIM` chunk gives the background colour (4 bytes) and how often to repeat (2 bytes, 0 for without end). Each frame is an `ANMF` chunk with its place, size, time on screen, and whether it is mixed with the frame before or cleared afterwards. Inside is a normal still picture, lossy (`VP8 `, perhaps with `ALPH`) or lossless (`VP8L`).

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: WebP](https://en.wikipedia.org/wiki/WebP) (the extended format with animation was announced on 3 October 2011)
