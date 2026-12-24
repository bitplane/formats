---
id: caimans-gba-video
name: "Caimans GBA video"
also_known_as: ["Caiman video", "Caimans 2.2", "Caimans Pro"]
kinds: ["video"]
extensions: ["gba"]
mime_types: []
platforms: ["Game Boy Advance"]
developers: ["Caimans"]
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
needs: ["date", "samples", "extension"]
---

# Caimans GBA video

Films for the Game Boy Advance, made with a video tool by the company Caimans. Player and film stand together in a file for a game cartridge. The pictures of version 2.2 are built from two tables of small squares.

## How to recognise it

There is no signature. The reader knows a 2.2 file by three places: 0x96 at 0xB2, 0x08707720 at 0x213C and 0x08002710 at 0x2154.

## Versions and variants

- 2.2, described here
- Pro, with a very different packing: 16 × 16 squares with movement in half pixels, which are cut in halves again and again. Its code tables are part of the player in the file

## What opens it

| Program | What it does |
|---|---|
| [mobipeg](https://github.com/quatric/mobipeg) | a version of FFmpeg that plays and writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- mobipeg, [`caimans22dec.c`](https://github.com/quatric/mobipeg/blob/1516769f8172cba84593ee01d57a1d8e28eca2a0/libavcodec/caimans22dec.c): reader for the pictures of 2.2
- PNGCrushCS, [notes on 2.2](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Caimans22.md) and [notes on Pro](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/CaimansPro/SPEC.md): description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

**File (2.2).** In the known file, a film made to show the tool, the player ends at 0x2710. There the pictures start. Each is followed by 8 bytes that aren't used. They end at 0x707720, where the sound begins. There are 16 pictures and 10,512 samples in a second.

**Picture (2.2).** Numbers have the low byte first where nothing else is said.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | 0 whole picture, 1 not |
| 1 | 3 | size of the picture data with this head, **high byte first** |
| 4 | 2, 2 | width, height |
| 11 | 1 | 0x10 whole picture, 0x11 not |
| 12 | 2 | size n of the parts, plus 12 |
| 18 | 2 | height h of the stored rows, up to 132 |
| 20 | 2 | width, 240 |
| 22 | n | parts |

Bytes not named here are 1 or 0 and have no known use. The screen has 240 × 160 pixels. The stored rows start at row 28, the others are black. A whole picture first clears both tables and the screen.

**Part:** kind (2), size with these 4 bytes (2), data.

| Kind | Meaning |
| --- | --- |
| 0x2000 | table A (fine) from entry 0 on, 6 bytes for each entry |
| 0x2100 | changes in table A: 4 bytes with 32 marks, highest bit first, then 6 bytes for each mark that is 1. This goes on for the next 32 entries, up to 256 |
| 0x2200, 0x2300 | the same for table B (coarse) |
| 0x3200, 0x8200 | picture: one entry of B for each square |
| 0x3000, 0x8000 | picture: marks tell between A and B |
| 0x3100, 0x8100 | picture: some squares stay |

**Entry:** four values of brightness Y (1 each, top left, top right, bottom left, bottom right), then d1 and d2 (1 each, with sign).

- red = Y + 2 × d2
- green = Y − d2 − ((d1 + 1) >> 1)
- blue = Y + 2 × d1

Each is brought to 5 bits: up to 0 gives 0, above 247 gives 31. Otherwise the lower 3 bits decide: value / 8, plus 1 if they are larger than a limit. The limit is 2 or 5, changing from pixel to pixel like a chess board, with 2 at the top left. A pixel of the screen has red in bits 0 to 4, green in 5 to 9 and blue in 10 to 14.

**Squares** have 4 × 4 pixels and go row by row over the stored rows. With an entry of B each value of Y fills 2 × 2 pixels. With A four entries are needed (top left, top right, bottom left, bottom right), each for 2 × 2 pixels with their own Y.

- *0x3200:* a byte for each square, the number in B.
- *0x3000:* 4 bytes with 32 marks, highest bit first. Then for each mark 0 a byte (B), 1 four bytes (A). Then the next marks.
- *0x3100:* also marks, 4 bytes at a time. 0: the square stays. 1: the next mark tells between B (0) and A (1). The next 4 bytes are read from the same data when all 32 marks are used up and another one is needed.

**Sound:** ADPCM with the steps of IMA, lower half of a byte first. The place in the table of steps changes by −1, −1, −1, −1, 2, 4, 7, 12, and for the largest value 7 half a step more is added.

## Open questions and notes

- The reader of the pictures takes any unknown kind of part as empty.
- The layout of the Pro pictures isn't described here step by step. Its tables of codes and squares have to be taken from the player in the file.

## Sources

- Date: no source
- [`caimans22dec.c`](https://github.com/quatric/mobipeg/blob/1516769f8172cba84593ee01d57a1d8e28eca2a0/libavcodec/caimans22dec.c)
- [notes on 2.2](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/Caimans22.md)
- [notes on Pro](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Codecs/CaimansPro/SPEC.md)
