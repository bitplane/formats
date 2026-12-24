---
id: 3do-cel
name: "3DO cel and image files"
also_known_as: ["3DO cel", "3DO IMAG", "3DO ANIM", "3DO banner", "CCB"]
kinds: ["raster image", "animation", "game graphics, sprite or bitmap font"]
extensions: ["cel", "anim", "imag", "img"]
mime_types: []
platforms: ["3DO"]
developers: ["The 3DO Company"]
first_released: "<=1994"
date_basis: "sourced limit: the header file of the 3DO Company is dated 23 November 1994, [form3do.h](https://github.com/trapexit/3do-devkit/blob/54c277b1f2eb7b50961c56ea39a23b85075af305/include/3do/form3do.h)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# 3DO cel and image files

The picture files of the 3DO game console. A "cel" is a picture that the console's drawing hardware can stretch and turn; the same family of files has whole screens and animations. For the film files of this console, see [3DO stream](../0-9/3do-stream.md).

## How to recognise it

A cel starts with `CCB ` (with a space), a screen picture with `IMAG` and an animation with `ANIM`. Some files start with `3DO ` and have one of these after it. A start-up banner has `01` and then `APPSCRN`. Picture data without a header is recognised only by its size.

## Versions and variants

| Kind | Content |
|---|---|
| cel | one or more pictures of 1 to 16 bits per pixel, with or without packing |
| `ANIM` | cels shown one after another |
| `IMAG` | a picture for the whole screen |
| banner | the picture shown when a disc starts |
| raw screen | only the pixels in the order of the video memory: 153,600 bytes for 320 × 240, 202,752 bytes for 352 × 288 |

## What opens it

| Program | What it does |
|---|---|
| [3it](https://github.com/trapexit/3it) (open source) | turns cels, animations, screen pictures and banners into PNG, BMP or JPEG and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [form3do.h](https://github.com/trapexit/3do-devkit/blob/54c277b1f2eb7b50961c56ea39a23b85075af305/include/3do/form3do.h), the 3DO Company's own list of the parts of these files
- [cel_control_chunk.hpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/cel_control_chunk.hpp), [ccb_flags.hpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/ccb_flags.hpp) and [convert.cpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/convert.cpp), 3it's reader of cels
- [convert_imag_to_bitmap.cpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/convert_imag_to_bitmap.cpp), 3it's reader of screen pictures
- [write_banner.cpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/write_banner.cpp), 3it's writer of banners

## Samples

- [Examples of 3it](https://github.com/trapexit/3it/tree/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/examples): cels of nearly every kind, screen pictures and an animation

## Original software

None recorded yet.

## Related formats

- [3DO stream](../0-9/3do-stream.md): films on the same console
- [FSH (EA Sports)](../f/fsh-ea-sports.md): picture library of Electronic Arts, also used on the 3DO
- [Sherlock Holmes 3DO graphics (3DA, 3DX)](../s/sherlock-holmes-3do.md): the cels of one game

## Technical specification

From the 3DO Company's header and from 3it. Numbers are big-endian. A file is a row of parts. Each has a name of 4 letters, its size with these 8 bytes included (4 bytes), and the content, filled up to a multiple of 4 bytes.

| Part | Content |
|---|---|
| `3DO ` | wrapper around the rest; may be missing |
| `CCB ` | description of a cel |
| `PLUT` | colours of a cel: their number (4 bytes), then 2 bytes each |
| `PDAT` | pixels of a cel |
| `ANIM` | number and speed of the frames |
| `IMAG` | description of a screen picture |
| `VDL ` | colour lists of a screen picture |
| `CPYR`, `DESC`, `KWRD`, `CRDT` | copyright, description, search words (separated by `;`), credits |
| `XTRA` | data of the program 3DO Animator |

A colour has 16 bits: the highest is not used for colour, then come 5 bits each of red, green and blue.

### Cel

The `CCB ` part has 80 bytes. After name and size follow 18 numbers of 4 bytes:

| Offset | Content |
|---|---|
| 8 | version, 0 |
| 12 | flags |
| 16 | three addresses, only used in memory |
| 28 | position x, y |
| 36 | six numbers for stretching and turning |
| 60 | how pixels are mixed (`PPMPC`) |
| 64 | first word of the picture description (`PRE0`) |
| 68 | second word (`PRE1`) |
| 72 | width, height |

| Flag | Meaning |
|---|---|
| `00000200` | packed |
| `00000020` | black counts as a colour. Without the flag, colour value 0 is transparent |
| `00400000` | `PRE0` and `PRE1` stand here. Without the flag they are the first bytes of `PDAT`: 4 bytes in a packed cel, 8 bytes otherwise |
| lowest 4 bits | upper bits of the colour number, for pixels of less than 5 bits |

`PRE0`: the lowest 3 bits give the bits per pixel (1 to 6 mean 1, 2, 4, 6, 8, 16). Bit `10` means that the pixels are colours and not numbers in the colour list. Bits 6 to 15 are the number of rows less 1. `PRE1`: the lowest 11 bits are the width less 1. Bit `800` marks the order of the video memory, see below. The distance between rows, in words of 4 bytes less 2, is in bits 24 to 31, or in bits 16 to 25 for 8 and 16 bits per pixel.

In an **unpacked** cel the rows run from top to bottom. The first pixel is in the highest bits, and each row ends on a multiple of 4 bytes. 3it writes at least 8 bytes per row.

In a **packed** cel each row begins with the distance to the next row, in words less 2: 1 byte, or 2 bytes for 8 and 16 bits per pixel. Then come packets. The first 2 bits give the kind and, except at the end of the row, 6 bits give the number of pixels less 1:

| Kind | Meaning |
|---|---|
| 0 | end of the row |
| 1 | that many pixels follow |
| 2 | that many transparent pixels |
| 3 | one pixel follows, repeated that many times |

The packets run on as bits: a packet can start in the middle of a byte. A row starts at a multiple of 4 bytes.

What a pixel means:

| Bits | Pixels are colours | Pixels are numbers |
|---|---|---|
| 1, 2, 4 | not used | number in the colour list, with the upper bits from the flags |
| 6 | not used | the lowest 5 bits are the number |
| 8 | 3 bits red, 3 green, 2 blue | the lowest 5 bits are the number, the upper 3 a brightness step |
| 16 | 5 bits each of red, green and blue | the lowest 5 bits are the number |

With bit `800` in `PRE1`, two rows are stored together: a pixel of the upper row, then the pixel below it, and so on.

### Animation

The `ANIM` part has the version (0), the kind (0: every frame has its own `CCB `; 1: one `CCB ` for all), the number of frames, the time per frame in sixtieths of a second, the first frame and the number of loops, 4 bytes each. Each loop has its start, end, count and pause.

### Screen picture

The `IMAG` part has 28 bytes, with the 8 bytes of name and size:

| Offset | Size | Content |
|---|---|---|
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | bytes per row |
| 20 | 1 | bits per pixel: 8, 16 or 24 |
| 21 | 1 | 3 for red, green, blue; 1 for colour numbers |
| 22 | 1 | number of planes |
| 23 | 1 | 0 for RGB, 1 for brightness and colour difference |
| 24 | 1 | 0 not packed, 1 packed like a cel |
| 25 | 1 | layout of the brightness and colour data |
| 26 | 1 | order of the pixels: 0 row by row, 1 two rows together |
| 27 | 1 | version, 0 |

3it reads only unpacked pictures of 16 bits per pixel with two rows together, and one kind with 24 bits of colour. In a `VDL ` part each record says for how many rows it holds and gives 32 steps of red, green and blue, so a picture can change its colours from row to row.

### Banner

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 7 | `APPSCRN` |
| 8 | 4 | size |
| 12 | 2 | height |
| 14 | 2 | width |
| 16 | 1 | bits per pixel, 16 |
| 17 | 1 | kind |
| 18 | 6 | not used |
| 24 | | pixels of 16 bits, two rows together |

## Open questions and notes

- The comment in the 3DO Company's header gives 24 as the size of the `IMAG` part, but the fields add up to 28, and 3it asks for 28.
- 3it says itself that it doesn't cover every combination of the drawing hardware.

## Sources

- [form3do.h](https://github.com/trapexit/3do-devkit/blob/54c277b1f2eb7b50961c56ea39a23b85075af305/include/3do/form3do.h)
- [cel_control_chunk.hpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/cel_control_chunk.hpp)
- [ccb_flags.hpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/ccb_flags.hpp)
- [convert.cpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/convert.cpp)
- [convert_imag_to_bitmap.cpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/convert_imag_to_bitmap.cpp)
- [write_banner.cpp](https://github.com/trapexit/3it/blob/602e1c625816e29cfeb95d64cdbf8c0cb3c07c57/src/write_banner.cpp)
