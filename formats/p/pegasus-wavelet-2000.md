---
id: pegasus-wavelet-2000
name: "Pegasus PICVideo Wavelet 2000 (PVW2)"
also_known_as: ["PVW2", "Pegasus Motion Wavelet 2000"]
kinds: ["video"]
extensions: ["avi"]
mime_types: []
platforms: ["Windows"]
developers: ["Pegasus Imaging"]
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
needs: ["date", "samples", "official document"]
---

# Pegasus PICVideo Wavelet 2000 (PVW2)

A packing with wavelets and arithmetic coding for AVI files.

## How to recognise it

The packing `PVW2` in an AVI file, and `PIC2` in the stream format.

## Versions and variants

- Pictures as Y, U and V planes, or as one picture with three channels
- Key pictures only, or also differences from the last picture

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS) | reads the usual kinds and writes key pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [PVW2: Pegasus PICVideo Wavelet 2000](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Pvw2/SPEC.md): description, with all tables

## Samples

None recorded yet.

## Original software

- PICVideo Wavelet 2000 Codec

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) is the file around it

## Technical specification

Numbers have the low byte first.

**Behind the bitmap head** stand, among others: size − 4 (4), 64 bytes of settings, at 0x44 width (4), at 0x48 height (4), at 0x50 the number 4, at 0x54 the size and at 0x58 the place of a head for the Y plane, at 0x5C and 0x60 the places of the changes to it for U and V.

The head for a plane is `PIC2` and parts: kind (1), size (4), data. The part 0x22 has the name of the filter and the number of steps N, the part 6 (size 0xFFFFFFFF) a byte D and the head of the packing: D1 51, version, width at 8 and height at 10 (2 each), then for each channel steps that are left out S (1), steps N (1), 2 bytes, quantizer (2) and names of the filters.

*Changes:* if the first byte is not 0, it is a whole head. Otherwise each byte c means: copy c & 63 bytes, then take c >> 6 new ones in place of as many old ones. The rest is copied.

**Picture:** size − 4 (4), flags (1: bit 0 key picture), then for Y, U and V the size (4) and the data. If the second way of differences is used, a byte stands before the size in pictures that aren't key pictures: 0 the plane stays, 1 as usual, 2 rectangles.

**Plane:** a quantizer (2) if bit 7 of D is 1, then parts. 0x91: all is set to 0, two limits (1 each), values. 0x81: values that are added to those of the last picture. 0x80, 0xA0, 0xA1 and 0 are ends.

**Order of the values.** The sizes are filled up to a multiple of 2^(N + 1). First the smallest band, then for each step the bands with detail in y, in x and in both. A band is cut into strips of 8 rows. In a strip the values go down the first column, up the second one, and so on.

**Coder.** Bits come from an arithmetic coder with tables for its states (ELS). A number n is told by e ones and a zero, and e bits behind them, the first one with a learned chance: n = 2ᵉ × 1.bits as a floating-point number. First stands a run of zeros, if a bit tells so, then a value: size n + 1, a bit for the sign (1 negative), again a run, and so on. The value is multiplied by the quantizer / 8.

The filter is the pair 9/7 (`b09`). At the end 128 is added.

## Open questions and notes

- The tables of the coder and the numbers of the filter aren't repeated here. They are in the description, and no reader can be written without them.

## Sources

- Date: no source
- [PVW2: Pegasus PICVideo Wavelet 2000](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Pvw2/SPEC.md)
