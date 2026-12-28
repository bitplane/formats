---
id: lucifen-elg
name: "Lucifen ELG picture"
also_known_as: []
kinds: ["raster"]
extensions: ["elg"]
mime_types: []
platforms: ["Windows"]
developers: ["Lucifen"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Lucifen ELG picture

The picture format of the Lucifen Easy Game System, an engine for Japanese visual novels. It can hold a place on the screen.

## How to recognise it

The file starts with `ELG`, followed by one of the bytes 01, 02, 08, 18 or 20 (hex).

## Versions and variants

| Fourth byte | Header |
|---|---|
| 08, 18, 20 | this byte is the number of bits per pixel; no place |
| 01 | bits per pixel, then the place, then the size |
| 02 | bits per pixel, then the size, then the place, then extra blocks |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns all kinds into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | turns the kinds without a place and the kind 01 into BMP |
| [Lucifen-Tools](https://github.com/UBTL/Lucifen-Tools/blob/3dc69f52d4870471e396d2d7ec5a3974a6ccff23/elg2png.py) | a Python script that turns all kinds into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageELG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lucifen/ImageELG.cs)
- [arc_unpacker, `elg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/lucifen/elg_image_decoder.cc)
- [Crass, `Lucifen.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Lucifen/Lucifen.cpp)
- [Lucifen-Tools, `elg2png.py`](https://github.com/UBTL/Lucifen-Tools/blob/3dc69f52d4870471e396d2d7ec5a3974a6ccff23/elg2png.py)

## Samples

None recorded yet.

## Original software

No game is linked: archive.org was searched for a trial and for an edition for all ages, and has neither. The maker's site no longer answers, and the web archive's list of lucifen.jp has no program.

## Related formats

None known.

## Technical specification

Numbers have the low byte first; places are signed.

| Offset | Size | Plain kinds | Kind 01 | Kind 02 |
|---|---|---|---|---|
| 0x03 | 1 | bits per pixel | 1 | 2 |
| 0x04 | 1 | width (2) | bits per pixel | bits per pixel |
| 0x05 | 4 | | x, y (2 each) | width, height (2 each) |
| 0x06 | 2 | height | | |
| 0x09 | 4 | | width, height (2 each) | x, y (2 each) |

The data start at 0x08 in the plain kinds and at 0x0D in the others. In kind 02 there are extra blocks first: a byte that isn't 0, then the length of the block in 4 bytes, which counts these four bytes too. A byte 0 ends the list. Their meaning isn't known; the readers skip them.

There are 8, 24 or 32 bits per pixel. Pixels are blue, green, red, and the top row comes first.

- 8 bits: 256 colours, four bytes each (blue, green, red, unused), packed with the byte code below; then the pixels, packed the same way.
- 24 bits: the pixel code below.
- 32 bits: the colours with the pixel code, then all alpha values with the byte code.

**Both codes.** A control byte says what to do. 0xFF ends the block. There is no separate window: copies come from the part that is already unpacked. A distance of 1 means the unit just before the current place, and a copy may run into itself. In the tables, "b" is the next byte of the file, "c" the one after it.

**Pixel code** (counts and distances in pixels):

| Bits of the control byte, from the top | Meaning |
|---|---|
| 000nnnnn | n + 1 plain pixels |
| 001nnnnn | (n × 256 + b) + 33 plain pixels |
| 010nnnnn | one pixel follows; repeat it n + 2 times |
| 011nnnnn | one pixel follows after b; repeat it (n × 256 + b) + 34 times |
| 1000nnnn | copy n + 1 pixels from distance b + 2 |
| 1001nnnn | copy c + 1 pixels from distance (n × 256 + b) + 2 |
| 1010nnnn | distance (n × 65536 + b × 256 + c) + 4098; the next byte + 1 is the count |
| 10110nnn | copy one pixel from distance n + 2 |
| 10111nnn | copy one pixel from distance (n × 256 + b) + 10 |
| 110000nn | copy one pixel from (n × 256 + b) + 16 rows above |
| 110001nn | the same, one pixel further left |
| 110010nn | the same, one pixel further right |
| 110011nn | copy one pixel from distance (n × 256 + b) + 2058 |
| 1101nnnn | copy one pixel from n + 1 rows above |
| 1110nnnn | the same, one pixel further left |
| 1111nnnn | the same, one pixel further right |

**Byte code** (counts and distances in bytes):

| Bits of the control byte, from the top | Meaning |
|---|---|
| 000nnnnn | n + 1 plain bytes |
| 001nnnnn | (n × 256 + b) + 33 plain bytes |
| 010nnnnn | one byte follows; repeat it n + 3 times |
| 011nnnnn | one byte follows after b; repeat it (n × 256 + b) + 35 times |
| 1000nnnn | copy n + 2 bytes from distance b + 2 |
| 1001nnnn | copy c + 4 bytes from distance (n × 256 + b) + 3 |
| 1010nnnn | copy 3 bytes from distance (n × 256 + b) + 3 |
| 1011nnnn | copy 4 bytes from distance (n × 256 + b) + 3 |
| 110nnnnn | copy one byte from distance n + 1 |
| 111nnnnn | copy 2 bytes from distance n + 2 |

## Open questions and notes

- **0xFF as a control byte:** it always means the end, so "16 rows above, one pixel further right" and "2 bytes from distance 33" can't be written.

## Sources

- Date: no source
- [GARbro, `ImageELG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lucifen/ImageELG.cs)
- [arc_unpacker, `elg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/lucifen/elg_image_decoder.cc)
- [Crass, `Lucifen.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Lucifen/Lucifen.cpp)
- [Lucifen-Tools, `elg2png.py`](https://github.com/UBTL/Lucifen-Tools/blob/3dc69f52d4870471e396d2d7ec5a3974a6ccff23/elg2png.py)
