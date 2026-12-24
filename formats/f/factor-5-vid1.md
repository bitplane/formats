---
id: factor-5-vid1
name: "Factor 5 VID1"
also_known_as: ["VID1"]
kinds: ["video"]
extensions: ["vid"]
mime_types: []
platforms: ["GameCube", "Xbox", "PlayStation 2"]
developers: ["Factor 5"]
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

# Factor 5 VID1

A film file of games that use tools by Factor 5. The file is a chain of chunks. The pictures are packed in a way of its own that is close to MPEG-4.

## How to recognise it

The letters `VID1` or, turned around, `1DIV` at the start.

## Versions and variants

- `VID1`: numbers with the high byte first (GameCube)
- `1DIV`: numbers with the low byte first, names turned around (Xbox)

## What opens it

| Program | What it does |
|---|---|
| [VID1-Preservation](https://github.com/niemasd/VID1-Preservation/blob/79391b14653aed0cfbeac04ed695ebe5185b1445/vid1_decode.py) (Python, mostly AI-written) | turns the pictures into a Matroska film with the lossless codec FFV1 |
| [librempeg](https://github.com/librempeg/librempeg/blob/20caceee55e5eec77edcd7e710696479c76e8130/libavformat/vid1.c) (C) | takes the file apart and plays the sound, but not the pictures |
| [vgmstream](https://github.com/vgmstream/vgmstream/blob/cd98dc3337de202a7bf641a3e6e718546f1ecb99/src/meta/vid1.c) (C) | plays the sound only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MultimediaWiki, [Factor 5 VID1](https://wiki.multimedia.cx/index.php?title=Factor_5_VID1): description of the pictures
- PNGCrushCS, [`vid1-container-spec.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/vid1-container-spec.md): description, also from librempeg and vgmstream

## Samples

None recorded yet.

## Original software

- Enter the Matrix (GameCube, Xbox)
- Gun and Tony Hawk's American Wasteland (GameCube)
- The Lord of the Rings: The Return of the King, and The Third Age (GameCube). Their sound is in separate `.scg` files

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `VID1` |
| 4 | 4 | place of `HEAD` |

**`HEAD`:** name, size with this head, 4 more bytes, then chunks with name (4), size with name and size (4) and data. A name of 0 is filling.

**`VIDH`** in `HEAD`, counted from the name: width (2) at 12, height (2) at 14, number of pictures (4) at 16, pictures in a second (2) at 26 above and (2) at 28 below the line.

**`AUDH`** in `HEAD`, counted from the name: packing (4) at 12, samples in a second (4) at 16, channels (1) at 20. The packing is `PC16` plain, `XAPM` ADPCM of the Xbox, `APCM` ADPCM of the GameCube with 32 bytes of settings for each channel from 22 on, or `VAUD` Vorbis.

**`FRAM`** follows for each picture: 32 bytes of head, whose size covers all of it, then chunks:

- `VIDD`: name, size, 4 bytes, packed picture
- `AUDD`: name, size, 4 bytes, size of the sound (4), sound
- `SUBT`: librempeg knows this name and skips it

A name of 0 ends the file.

**A packed picture** is close to MPEG-4 Advanced Simple Profile, with a head of its own. The highest bit of a byte comes first:

| Bits | Meaning |
| --- | --- |
| 16 | a mark, 1 in the file that VID1-Preservation was tested with |
| 2 | kind: 0 whole picture (I), 1 changes (P), 2 changes from both sides (B), 3 changes with movement of the whole picture (S) |
| 1 | 1: further settings follow |
| … | the further settings, see below |
| 1 | way of rounding |
| 3 | threshold for the packing of the mean values (`intra_dc_vlc_thr` in MPEG-4) |
| 5 | quantiser, not 0 |
| 3 | not for I: range of the forward movements |
| 3 | only for B: range of the backward movements |
| 32 | time |
| … | only for S: the movement of the whole picture |

Then the head is filled up to a whole byte.

**Further settings:** 1 bit, and if it is set 2 bits with the number of points for the movement of the whole picture and 2 bits with its accuracy. 1 bit, and if it is set two tables for the quantiser: for each, brightness first and colour second, 1 bit whether it is there and 64 bytes. At last 2 bits. The first one stands for the kind of macroblocks that MPEG-4 uses for interlaced pictures. The other isn't known.

**The macroblocks** follow in the way of MPEG-4, with the same code tables. A B picture has a head of its own for each macroblock: 1 bit for left out, 1 bit for coded, the kind (1 to 4 bits), 6 bits that tell which blocks are stored if it is coded, a change of the quantiser (1 to 2 bits), and the movements.

## Open questions and notes

- The containers in the four readers agree. librempeg calls the pictures MPEG-2; the two descriptions and the decoder say MPEG-4.
- In front of a packed picture librempeg skips 6 bytes, the 4 bytes and the mark. VID1-Preservation tries several lengths and keeps the one that fits best.
- VID1-Preservation found a detail that the wiki doesn't have: with the bit for interlaced macroblocks, a P picture has a further byte with 0 behind the head, and the filling can be a whole byte 0x80.
- How the movement of the whole picture is written isn't settled. The decoder knows several ways and tries them.

## Sources

- Date: no source
- [Factor 5 VID1](https://wiki.multimedia.cx/index.php?title=Factor_5_VID1)
- VID1-Preservation, [vid1_decode.py](https://github.com/niemasd/VID1-Preservation/blob/79391b14653aed0cfbeac04ed695ebe5185b1445/vid1_decode.py)
- librempeg, [vid1.c](https://github.com/librempeg/librempeg/blob/20caceee55e5eec77edcd7e710696479c76e8130/libavformat/vid1.c)
- vgmstream, [vid1.c](https://github.com/vgmstream/vgmstream/blob/cd98dc3337de202a7bf641a3e6e718546f1ecb99/src/meta/vid1.c)
- [`vid1-container-spec.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/vid1-container-spec.md)
