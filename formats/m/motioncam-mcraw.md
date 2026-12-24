---
id: motioncam-mcraw
name: "MotionCam RAW video (MCRAW)"
also_known_as: ["MCRAW"]
kinds: ["video", "camera raw"]
extensions: ["mcraw"]
mime_types: []
platforms: ["Android"]
developers: ["MotionCam"]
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
needs: ["date"]
---

# MotionCam RAW video (MCRAW)

Raw video from the Android app MotionCam Pro. It has the plain values of the camera's sensor, packed without loss, together with sound and the facts that are needed to develop the pictures.

## How to recognise it

The text `MOTION ` and the byte 3 at the start.

## Versions and variants

- Pictures packed in way 6 (old) or 7

## What opens it

| Program | What it does |
|---|---|
| [MotionCam decoder](https://github.com/mirsadm/motioncam-decoder) | example program by the maker of the app, writes DNG pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MotionCam decoder, [`Container.hpp`](https://github.com/mirsadm/motioncam-decoder/blob/b931ec0e2466c8217c49f13df925531b78f76e33/lib/include/motioncam/Container.hpp), [`Decoder.cpp`](https://github.com/mirsadm/motioncam-decoder/blob/b931ec0e2466c8217c49f13df925531b78f76e33/lib/Decoder.cpp), [`RawData.cpp`](https://github.com/mirsadm/motioncam-decoder/blob/b931ec0e2466c8217c49f13df925531b78f76e33/lib/RawData.cpp) and [`RawData_Legacy.cpp`](https://github.com/mirsadm/motioncam-decoder/blob/b931ec0e2466c8217c49f13df925531b78f76e33/lib/RawData_Legacy.cpp): reader by the maker of the app
- PNGCrushCS, [notes on MCRAW](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Mcraw/SPEC.md): description of the file and of both packings

## Samples

- The page of the MotionCam decoder links to a file

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. After the first 8 bytes the file is a row of items: kind (4), size of the data (4), data.

| Kind | Data |
| --- | --- |
| 2 | picture |
| 3 | text in JSON. The first item of the file is about the camera. One after each picture is about this picture |
| 5 | sound, 16 bits with sign |
| 6 | time of the sound in nanoseconds (8). Older files lack it |
| 7 | sound as floating point numbers |
| 4 | list of the sound: number (8), time of the start in milliseconds (8), then place and time (8, 8) of each |
| 8, 9 | list and data of the turning sensor |
| 10, 11 | list and data of the moving lens |
| 12, 13 | list and data of the acceleration sensor |
| 1 | list of the pictures |
| 0 | end |

The last 24 bytes are the item 0 with the size 16: 0x8A905612 (4), number of pictures (4), place of the list of pictures (8). Each entry of the list has a place (8) and a time in nanoseconds (8). The list isn't always in an item of its own.

**Text about the camera**, among others: `sensorArrangment` (written like this) with the order of colours `rggb`, `grbg`, `gbrg` or `bggr`, `whiteLevel`, the level of black, colour matrices, and in `extraData` the samples in a second and the channels of the sound. **Text about a picture:** `width`, `height`, `compressionType` (6 or 7), `timestamp`.

**Way 6.** Each row is filled up to a multiple of 32 pixels. A group is 32 pixels: first the 16 with even numbers, then the 16 with odd numbers, each half packed by itself. A half has a head of 2 bytes, high byte first. The upper 4 bits are the number of bits b, the lower 12 bits a value v. Then follow 16 numbers of b bits, highest bit first. For b from 11 on they have 16 bits, high byte first. For 0 there are none. v is added to each.

**Way 7.** A head: filled width (a multiple of 64), filled height (a multiple of 4), place of the list of bits, place of the list of values (4 each). The packed pixels start at 16. The picture has parts of 64 × 4 pixels. A part has four groups of 64 numbers, one for each colour of the sensor's pattern of 2 × 2: first the 32 pixels of the upper row, then those 2 rows below.

The two lists have the number of bits and the value to add for each group. Each list starts with a count (4), a multiple of 64. Then come groups of 64 numbers with a head of 2 bytes as in way 6, but packed like the pixels below.

A group with b bits has eight lanes. Lane i holds the numbers i, i + 8, i + 16 up to i + 56, called g0 to g7 here. Its bytes stand 8 apart: byte i of the first eight bytes, byte i of the next eight and so on. In each byte the first part named is in the lowest bits:

| b | Bytes of a lane |
| --- | --- |
| 0 | none, all numbers are 0 |
| 1 | g0 to g7, one bit each |
| 2 | g0 to g3; g4 to g7 |
| 3 | g0, g1, bits 0–1 of g2; g3, g4, bits 0–1 of g5; g6, g7, bit 2 of g2, bit 2 of g5 |
| 4 | g0, g1; g2, g3; g4, g5; g6, g7 |
| 5 | g0, bits 0–2 of g5; g1, bits 0–2 of g6; g2, bits 0–2 of g7; g3, bits 3–4 of g5, bit 3 of g7; g4, bits 3–4 of g6, bit 4 of g7 |
| 6 | g0 to g5 in the lower 6 bits of six bytes. The upper 2 bits of the first three are g6, those of the last three g7, lowest bits first |
| 7, 8 | one byte for each number, in order |
| 9, 10 | twice for 4 numbers: their lower 8 bits in four bytes, then one byte with 2 more bits of each |
| 11 to 16 | 2 bytes for each number, in order |

The values of the pixels aren't stretched to 16 bits.

## Open questions and notes

- These notes say that another reader takes the bits of b = 1 in a different order.

## Sources

- Date: no source
- [`Container.hpp`](https://github.com/mirsadm/motioncam-decoder/blob/b931ec0e2466c8217c49f13df925531b78f76e33/lib/include/motioncam/Container.hpp)
- [`Decoder.cpp`](https://github.com/mirsadm/motioncam-decoder/blob/b931ec0e2466c8217c49f13df925531b78f76e33/lib/Decoder.cpp)
- [`RawData.cpp`](https://github.com/mirsadm/motioncam-decoder/blob/b931ec0e2466c8217c49f13df925531b78f76e33/lib/RawData.cpp)
- [`RawData_Legacy.cpp`](https://github.com/mirsadm/motioncam-decoder/blob/b931ec0e2466c8217c49f13df925531b78f76e33/lib/RawData_Legacy.cpp)
- [notes on MCRAW](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Mcraw/SPEC.md)
