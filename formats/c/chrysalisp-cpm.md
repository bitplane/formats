---
id: chrysalisp-cpm
name: "ChrysaLisp pixmap (CPM)"
also_known_as: ["CPM", "FLM"]
kinds: ["raster", "animation"]
extensions: ["cpm", "flm"]
mime_types: []
platforms: ["ChrysaLisp"]
developers: ["Chris Hinsley"]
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
needs: ["date", "samples", "second reader"]
---

# ChrysaLisp pixmap (CPM)

The pictures of ChrysaLisp, an operating system for many processors working together. They come in seven colour depths and can be packed. A film is a chain of such pictures.

## How to recognise it

The first four bytes are `MPC.` for a picture and `MLF.` for a film.

## Versions and variants

- **Version 1**: always packed with run lengths
- **Version 2**: a flag tells how the pixels are packed
- **Film**: later frames can hold only what changed

## What opens it

| Program | What it does |
|---|---|
| [ChrysaLisp](https://github.com/vygr/ChrysaLisp) (written with the help of AI) | reads and writes them; its command `tocpm` converts other pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [cpm.inc](https://github.com/vygr/ChrysaLisp/blob/d386fd99835d0f058fecdace3e7313fe38500105/lib/image/cpm.inc), reader and writer, written with the help of AI
- [rle.inc](https://github.com/vygr/ChrysaLisp/blob/d386fd99835d0f058fecdace3e7313fe38500105/lib/streams/rle.inc), the packing
- [class.vp](https://github.com/vygr/ChrysaLisp/blob/d386fd99835d0f058fecdace3e7313fe38500105/gui/pixmap/class.vp) and [flm.vp](https://github.com/vygr/ChrysaLisp/blob/d386fd99835d0f058fecdace3e7313fe38500105/gui/pixmap/flm.vp), the colours and the frames of a film

## Samples

None recorded yet.

## Original software

- [ChrysaLisp](https://github.com/vygr/ChrysaLisp/tree/d386fd99835d0f058fecdace3e7313fe38500105), source code

## Related formats

- [ChrysaLisp Whiteboard drawing](../c/chrysalisp-whiteboard.md), drawings of the same system.

## Technical specification

From the system's own source. No second reader was found. Numbers have 32 bits, little-endian.

| Offset | Meaning |
|---|---|
| 0 | `MPC.` or `MLF.` |
| 4 | flags: 1 packed with run lengths, 2 packed with LZ4 around that. In version 1 the flags don't count: the pixels always have run lengths |
| 8 | version, 1 or 2 |
| 12 | kind of pixel, see below |
| 16 | width |
| 20 | height |
| 24 | 0 |

| Kind | Pixel |
|---|---|
| 1 | black or white |
| 8 | grey |
| 12 | 4 bits each for alpha, red, green, blue, in 16 bits |
| 15 | 1 bit alpha, 5 bits each for red, green, blue, in 16 bits |
| 16 | 5 bits red, 6 green, 5 blue |
| 24 | red, green, blue |
| 32 | alpha, red, green, blue |

The first colour named is in the highest bits.

**Run lengths:** a byte n. Below 128, n + 1 pixels follow as they are. From 128 on, one pixel follows, which stands n − 127 times.

**Changes in a film:** a byte n. From 128 on, 256 − n pixels stay as they were in the frame before. Below 128, n new pixels follow.

## Open questions and notes

- How the bits of kinds 1 to 16 are laid into bytes was not checked.

## Sources

- Date: no source
- [cpm.inc](https://github.com/vygr/ChrysaLisp/blob/d386fd99835d0f058fecdace3e7313fe38500105/lib/image/cpm.inc)
- [rle.inc](https://github.com/vygr/ChrysaLisp/blob/d386fd99835d0f058fecdace3e7313fe38500105/lib/streams/rle.inc)
- [class.vp](https://github.com/vygr/ChrysaLisp/blob/d386fd99835d0f058fecdace3e7313fe38500105/gui/pixmap/class.vp)
- [flm.vp](https://github.com/vygr/ChrysaLisp/blob/d386fd99835d0f058fecdace3e7313fe38500105/gui/pixmap/flm.vp)
- [GitHub account of the maker](https://github.com/vygr): his name
