---
id: halic
name: "HALIC image"
also_known_as: ["High Availability Lossless Image Compression"]
kinds: ["raster image"]
extensions: ["halic"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Hakan Abbas"]
first_released: "<=2024"
date_basis: "sourced limit: the repository of the program was made in February 2024"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "second reader"]
---

# HALIC image

A lossless format for photos that aims at speed and little use of memory. The author publishes ready-made programs. The source code is public only for the early version 0.4, so only that version can be described here.

## How to recognise it

Version 0.4 has no signature: the file starts with the width. For later versions nothing is published.

## Versions and variants

- **0.4**: colour photos of 8 bits per channel, one simple code for the differences. Source code published
- **1.0.0**: six levels, 8 and 16 bits, grey, colour and alpha. The author says that it codes in blocks, with rANS and with XXH3 checksums. Not known how the file is laid out

## What opens it

| Program | What it does |
|---|---|
| [HALIC](https://github.com/Hakan-Abbas/HALIC-High-Availability-Lossless-Image-Compression) (Windows, Linux) | turns PPM, PGM, PNM, PAM, PNG and BMP into HALIC and back. The same address offers a plug-in for XnView and XnConvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [0.4_decoder_main.cpp](https://github.com/Hakan-Abbas/HALIC-High-Availability-Lossless-Image-Compression/blob/5d5714fe6f8b2f3d710f3a17c3b3a1602e8db0d9/0.4_decoder_main.cpp) and [0.4_encoder_main.cpp](https://github.com/Hakan-Abbas/HALIC-High-Availability-Lossless-Image-Compression/blob/5d5714fe6f8b2f3d710f3a17c3b3a1602e8db0d9/0.4_encoder_main.cpp), the author's source of version 0.4

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the author's source of version 0.4. There is no independent reader.

| Size | Meaning |
|---|---|
| 2 | width, little-endian |
| 2 | height, little-endian |
| 1 | how the colours are changed, 0 or 1 |
| | codes, highest bit first |

**Colours:** each pixel has three values Y, U and V.

| Byte | Red | Green | Blue |
|---|---|---|---|
| 1 | Y | Y − V | U |
| 0 | U + green | Y − (U + V) / 4, rounded down | V + green |

**Codes:** each value is the difference from a guess. It is written as a Rice code: a number of 0 bits, a 1 bit, then K bits. K comes from a running average of the last values. It starts at 7 and is 10 at most. An odd code E means (E + 1) / 2, an even one −E / 2.

**Order:** first the first pixel, the first row, the left column and the right column, then the second row and the second column, and then the rest row by row. The three values of a pixel stand together.

**Guess:** at the edges the neighbours or their median are used. Elsewhere it comes from seven neighbours and their slopes. The decoder also learns, for 8,192 kinds of surroundings, how far the guess was off before, and corrects it. The source has the exact tables and limits.

## Open questions and notes

- The source also has a mode, commented out, that writes `GDC` and then the picture file as it was.

## Sources

- Date: [HALIC on GitHub](https://github.com/Hakan-Abbas/HALIC-High-Availability-Lossless-Image-Compression)
- [0.4_decoder_main.cpp](https://github.com/Hakan-Abbas/HALIC-High-Availability-Lossless-Image-Compression/blob/5d5714fe6f8b2f3d710f3a17c3b3a1602e8db0d9/0.4_decoder_main.cpp)
- [0.4_encoder_main.cpp](https://github.com/Hakan-Abbas/HALIC-High-Availability-Lossless-Image-Compression/blob/5d5714fe6f8b2f3d710f3a17c3b3a1602e8db0d9/0.4_encoder_main.cpp)
