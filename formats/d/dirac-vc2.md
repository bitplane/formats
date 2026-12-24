---
id: dirac-vc2
name: "Dirac and VC-2"
also_known_as: ["Dirac", "VC-2", "Dirac Pro", "SMPTE 2042"]
kinds: ["video"]
extensions: ["drc", "vc2"]
mime_types: []
platforms: ["any"]
developers: ["BBC"]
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
needs: ["date", "samples"]
---

# Dirac and VC-2

A free packing by the BBC that uses wavelets in place of the usual cosine transform. A part of it without movement became the standard SMPTE ST 2042-1 (VC-2).

## How to recognise it

`BBCD` at the start.

## Versions and variants

- Dirac with pictures that build on others and arithmetic coding
- VC-2: every picture stands alone; low delay and high quality kinds
- Alone, or in Ogg, Matroska, MP4 and transport streams

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it, and writes VC-2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`diracdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/diracdec.c): reader
- PNGCrushCS, [BBC Dirac / SMPTE VC-2](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Dirac/SPEC.md): description

## Samples

None recorded yet.

## Original software

- Schrödinger and dirac-research, the BBC's libraries

## Related formats

- [Ogg video](../o/ogg-video.md) can hold it

## Technical specification

Numbers in heads have the high byte first. The file is a row of units: `BBCD`, kind (1), distance to the next unit (4, 0 if not known), distance to the one before (4), data.

| Kind | Meaning |
| --- | --- |
| 0x00 | head of the sequence |
| 0x10 | end |
| 0x20 | other data |
| 0x30 | filling |
| 0x08 to 0x0A, 0x0C to 0x0E | picture, arithmetic coding |
| 0x48 to 0x4A, 0x4C to 0x4E | picture, plain codes |
| 0xC8, 0xCC | low delay |
| 0xE8, 0xEC | high quality |

In pictures of the first two rows the lower 2 bits are the number of pictures that they build on, and bit 2 tells that others build on this one. FFmpeg also takes 0x88 as low delay if the second number of the version is 2.

**Head of the sequence:** all numbers are Golomb codes: as long as a bit 0 comes, the next bit is added to the number (which starts at 1); a bit 1 ends it, and 1 is taken away. Version (two numbers), profile, level, number of one of 23 basic formats, then for size, colours, half pictures, pictures in a second, shape, shown part, range and colour space a bit each that tells whether other values follow. The last number is 0 for whole pictures and 1 for half pictures.

**Picture:** number (4), and in Dirac the numbers of the other pictures as differences, then, if others build on this one, the number of a picture that is no longer needed (also as a difference), the movement of overlapping blocks, then the wavelet: kind of filter, number of steps, and the values band by band. 

**Wavelet in VC-2** (Golomb codes, from the next whole byte): kind of filter, number of steps, slices across, slices down. Low delay then has the bytes of a slice as a fraction (two numbers), high quality has the number of bytes to leave out at each slice and a factor s for the sizes. A bit tells whether a table of quantizers follows: four numbers for the coarsest step (the smallest bands), then three for each finer one.

- Low delay slice: quantizer (7 bits), number of bits for Y (as many bits as 8 × the bytes of the slice needs), the values of Y, then those of the two colours in turn, one of each.
- High quality slice: the bytes to leave out, quantizer (1 byte), then for Y and each colour a size (1 byte, times s) and that many bytes of values.

The quantizer of a band is that of the slice minus the number in the table, but at least 0. The kinds of filter are 0 Deslauriers-Dubuc 9/7, 1 LeGall 5/3, 2 Deslauriers-Dubuc 13/7, 3 Haar, 4 Haar with a shift, 5 Fidelity, 6 Daubechies 9/7.

A value v becomes (|v| × factor + offset + 2) >> 2, with its sign. The factor for quantizer q is 4 × 2^(q/4), rounded. For pictures that stand alone the offset is 1 for q = 0, 2 for q = 1, otherwise (factor + 1) / 2 rounded down. At the end half of the range is added.

## Open questions and notes

- The standard for VC-2 is SMPTE ST 2042-1, by [SMPTE](https://www.smpte.org/standards), whose site doesn't let programs in. It wasn't opened for this page: the facts come from the sources below.

## Sources

- Date: no source
- [`diracdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/diracdec.c)
- [BBC Dirac / SMPTE VC-2](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Dirac/SPEC.md)
