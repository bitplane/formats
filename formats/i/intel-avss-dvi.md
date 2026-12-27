---
id: intel-avss-dvi
name: "Intel DVI AVSS"
also_known_as: ["AVSS", "AVS", "DVI movie", "ActionMedia video"]
kinds: ["video"]
extensions: ["avs"]
mime_types: []
platforms: ["DOS", "OS/2", "Windows"]
developers: ["Intel", "IBM"]
first_released: "<=1991"
date_basis: "sourced limit: IBM announced tools for these files in October 1991"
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

# Intel DVI AVSS

The film file of Intel's Digital Video Interactive, one of the first ways to play films on a PC. It needed the ActionMedia board. The file holds several streams with pictures and sound, and the pictures can be packed in many ways.

## How to recognise it

`IVDV` at the start and `SSVA` at 12.

## Versions and variants

- By the way the pictures are packed, see the list below
- The still pictures of the same system have files of their own, see [DVI](../d/dvi.md)

## What opens it

| Program | What it does |
|---|---|
| [dexvert](https://github.com/Sembiance/dexvert) | converts files with RTV 2.0 and 2.1 |
| [AVS to AVI File Converter](https://ardent-tool.com/video/avsavi.txt), Intel (closed) | turns files with RTV 2.0 and 2.1 or PLV 2.0 into AVI; for Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Appendix F, DVI Multimedia File Format](https://archive.org/download/EncyclopediaOfGraphicsFileFormatsCompanionCd-rom/GFF_CD.ISO/FORMATS%2FINTDVI%2FSPEC%2FAPPENDF.TXT): Intel's own specification, as plain text. It is on the [CD-ROM of the Encyclopedia of Graphics File Formats](https://archive.org/details/EncyclopediaOfGraphicsFileFormatsCompanionCd-rom), 1994, in the folder `FORMATS/INTDVI/SPEC`, also as a Word file. The drawings are missing in the text
- dexvert, [`avssVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/avssVideo/avssVideo.txt): description, with a reader beside it whose file says it was written by an AI program
- FFmpeg, [`indeo2.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo2.c) and [`indeo2data.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo2data.h): reader for the same packing in AVI files, with the four tables of pairs

## Samples

None recorded yet.

## Original software

- [Disks for IBM's ActionMedia II board](https://ardent-tool.com/video/ActionMedia.html): drivers of version 2.12.22 for Windows 3.1 (`am2win.zip`) and for OS/2 1.3 and 2.0 (`am2os2.zip`), and older ones of version 1.2
- [AVS to AVI File Converter](https://ardent-tool.com/video/avsavi.txt) X1.01 by Intel, for Windows, on the same page: turns some `.avs` films into AVI

None of them was opened for this page. IBM also sold an [ActionMedia II Developer's Toolkit](https://ardent-tool.com/video/291-594.txt), announced on 17 October 1991, with sample source code in C, a technical manual and tools for `.avs` files. No copy of it was found.

## Related formats

- [DVI](../d/dvi.md): the still pictures of the same system

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `IVDV` |
| 4 | 2 | size of this head, 12 |
| 6 | 2 | version, 1 |
| 8 | 4 | place of a note, 0 if there is none |

**Second head** at 12, 120 bytes, places from its start:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `SSVA` |
| 4 | 2 | size, 120 |
| 6 | 2 | version, 3 |
| 8 | 10 | groups of streams: number, size, place (4), version |
| 18 | 2 | size of a stream head, 44 |
| 20 | 2 | its version, 3 |
| 22 | 2 | number n of streams |
| 24 | 4 | place of the stream heads |
| 28 | 4 | place of the second stream heads |
| 32 | 12 | labels: number (4), place (4), size (2), version (2) |
| 44 | 4 | place of a head for the packing |
| 48 | 2 | its size |
| 50 | 2 | version of the pictures, 3 |
| 52 | 4 | number of pictures |
| 56 | 4 | size of a picture, 0 if they differ |
| 60 | 4 | place of the first picture |
| 64 | 4 | end of the pictures |
| 68 | 2 | size of the head of a picture, 12 + 4 × n |
| 70 | 2 | size of an entry in the list of pictures, 4 |
| 72 | 4 | place of this list, 0 if there is none |
| 76 | 2 | its version, 3 |
| 78 | 2 | pictures in a second |
| 80 | 8 | used while the file is changed |
| 88 | 32 | free |

All places count from the start of the file.

**Stream head:** `MRTS`, kind (2: 2 packed sound, 3 packed pictures, 5 data, 6 plain pictures, 7 filling), second kind (2: 1 Y, 11 U, 12 V, 13 YVU, 14 YUV), number of second heads (2), next stream (2), group (2), 2 bytes, flags (4), largest size (4), place of the second head (4), name (16).

**Second head**, first 104 bytes: name, size (2), version (2), name of the source file (80), its picture (4), its stream (2), 2 bytes, number of pictures it is for (4), place of the next one (4). After that:

- **Pictures** (`GMIC`), from 104: x, y, width, height, two crop sizes, two numbers for dropping pictures (2 each), distance of whole pictures (4), two buffer sizes (2 each), way of packing (2), 2 bytes, in version 4 another number (4).
- **Sound** (`IDUA`), from 104: name of a library (16), name of the packing (16) such as `adpcm4e`, `pcm8` or `dvaud44`, bits in a second (4), and others.

Ways of packing: 5, 6 PLV 1.0 and 1.5; 20, 21 PLV 2.0 and 2.0.1; 128 PIC; 129 JPEG; 192, 194, 195 RTV 1.0, 1.5H and 1.5; 200, 201, 202 RTV 2.0, 2.1 and 2.2. Only RTV 2.0 and 2.1 are described below.

**Picture record:** number (4), place of the last one (4), check number (4), size of the data of each stream (4 each). Then comes the data of the streams in order. All numbers of 4 bytes in this head joined by XOR give 0x46524D48. The list of pictures has the place of each. Its highest bit is 1 if playing can start there.

**RTV 2.** A size of 0, or data with only 16 bytes, repeats the last picture. Else:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | way of packing, 200 or 201 |
| 2 | 2 | 4 whole picture, 0 with changes |
| 4 | 4 | size in bits |
| 8 | 4 | 0 |
| 12 | 2 | height |
| 14 | 2 | width |
| 16 | 2 | flags: 4 whole picture, 8 half height is stored, 0x100 half width is stored |
| 18 | 2 | bits 0–1 table for Y, bits 2–3 table for V and U |
| 20 | 4 | not known for sure |
| 24 | 8 | sizes e of eight groups of codes |
| 32 | | bits: Y, then V, then U. V and U have a quarter of the width and height |

The bits are read from the lowest bit of a byte on. A code is g times 1 and a 0, then e[g] bits, highest first, that give q. Its number is q + the sum of 2^e of all groups before g. This number picks a symbol from a fixed list of 143:

- in base 16: 01 02 81 03 04 82 05 06 83 84 07 08 85 09 0A 0B 0C 0D 0E 86 0F 10 87 88 11 12 13 14 89 15 16 8A 17 18 8B 19 1A 8C 1B 1C 8D 1D 1E 8E 1F 20 8F 21 22 90
- then 23 to 7F in order

A symbol s below 0x80 is a pair of two pixels from the chosen table, each with 128 taken off. A symbol above 0x80 is a run of 2 × (s − 128) pixels without a difference.

- **Whole picture:** in the first row the pixel is the number of the table itself, and a run gives 128. In the other rows the difference is added to the pixel above.
- **Picture with changes:** 3 × difference / 4, rounded down, is added to the pixel of the last picture.

All results are limited to 0 to 255. Then the picture is stretched to its full size by repeating pixels and rows.

**Sound `adpcm4e`:** size of the data (2), 0xFF (1), 1 for one channel or 3 for two (1), samples in a second (2), 2 bytes, then blocks of 16 numbers of 2 bytes. With two channels the numbers of left and right take turns. In a block the first number has 4 samples that belong to the block before (unused in the first block), the second one sets value (upper 9 bits) and step (lower 7 bits), and the others have 56 samples. The samples of a number go from its highest 4 bits to the lowest. The change is (2 × (n & 7) + 1) × step / 8, negative if bit 3 of n is 1, rounded down.

## Open questions and notes

- The file has other parts that nobody describes: PLV, `dvaud44`, groups, labels.
- The description names the header `AVKALG.H` of Intel and IBM as the source of its field names.

## Sources

- Date: [IBM announcement 291-594](https://ardent-tool.com/video/291-594.txt), 17 October 1991
- [`avssVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/avssVideo/avssVideo.txt)
- [`indeo2.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo2.c)
- [`indeo2data.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/indeo2data.h)
- [Appendix F, DVI Multimedia File Format](https://archive.org/download/EncyclopediaOfGraphicsFileFormatsCompanionCd-rom/GFF_CD.ISO/FORMATS%2FINTDVI%2FSPEC%2FAPPENDF.TXT), Intel
- [ActionMedia II page of ardent-tool.com](https://ardent-tool.com/video/ActionMedia.html), and the [text about the converter](https://ardent-tool.com/video/avsavi.txt)
