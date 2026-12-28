---
id: cryo-hnm-6
name: "HNM6 film (Cryo)"
also_known_as: []
kinds: ["video"]
extensions: ["hnm"]
mime_types: []
platforms: ["Windows"]
developers: ["Cryo Interactive"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game China: The Forbidden City"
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

# HNM6 film (Cryo)

Films in true colour with sound from the later games of Cryo, such as China: The Forbidden City. The pictures mix blocks packed like JPEG with copies from other places. The versions with 256 colours are on [HNM4 and UBB2 film (Cryo)](../c/cryo-hnm-4.md).

## How to recognise it

The file starts with the letters `HNM6`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) with its [film reader](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/hnm_decoder.cpp) and [picture reader](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/hnm.cpp) | plays the films |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures. It says itself that speed and colours may be wrong |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM: video/hnm_decoder.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/hnm_decoder.cpp) (the file)
- [ScummVM: image/codecs/hnm.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/hnm.cpp) (the pictures)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/hnm.rs` and `src/input/decoders/hnm/hnm6.rs`

## Samples

None recorded yet.

## Original software

- [Chine: Intrigue dans la Cité interdite](https://archive.org/details/chineintriguedanslaciteinterdite), Cryo, October 1998, French edition, for Windows
- [Atlantis II, French edition](https://archive.org/details/Cryo_Atlantis_II_French_Version_Win95_1999), 1999, four CDs, for Windows
- [Beyond Atlantis 1.1](https://archive.org/details/beyond-atlantis-your-journey-awaits-v1.1-2000-cryo-dreamcatcher-4-cd-set), 2000, the American edition of Atlantis II, four CDs
- [Aztec, Italian edition](https://archive.org/details/aztec_202509), 1999, for Windows

None of them was opened for this page. The first one is the game that dates this page; whether the others use this version of the film was not checked.

## Related formats

- [JPEG](../j/jpeg.md)

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `HNM6` |
| 4 | 2 | unknown |
| 6 | 1 | sound: bits 5 and 6 are the speed (× 22,050 Hz, 0 for no sound), bit 7 is set for two channels |
| 7 | 1 | bits of a pixel |
| 8 | 2 | width, can be divided by 8 |
| 10 | 2 | height, can be divided by 8 |
| 12 | 4 | size of the file |
| 16 | 4 | number of frames |
| 20 | 4 | offset of a table |
| 24 | 4 | unknown |
| 28 | 4 | size of a picture in memory |
| 32 | 16 | unknown |
| 48 | 16 | copyright text |
| 64 | | frames |

Some files have a second header of 64 bytes at offset 64: samples in a second (4), bits (4), channels (4), 8 bytes, a text of 32 bytes that begins with `HNMS `, 12 bytes. In these, a sound chunk follows each frame: `SOUN`, its size with these 8 bytes (4), plain samples of 8 or 16 bits.

**Frame:** its size with these 4 bytes (3), one byte, then chunks. Each chunk has its size with this header (3), one byte, two letters, 2 bytes, and the data. It is filled up to a size that can be divided by 4.

| Letters | Data |
|---|---|
| `IX` | picture |
| `IW` | picture packed in another way, only with copies from itself |
| `AA` | sound with a header of 32 bytes: `CRYO_APC`, and at 20 and 24 the first values of left and right, at 28 a 1 for two channels. Then IMA ADPCM, 4 bits a sample, the upper half of a byte first or left |
| `BB` | sound that goes on, without a header |

**Picture:** six numbers of 4 bytes: quality, and the offsets of the bits, the long moves, the short moves, the coefficients, and the end. They count from the first of these numbers. A quality below 0 marks a key frame; its value without sign counts.

- Bits come in numbers of 4 bytes, highest bit first.
- Long moves have 2 bytes each.
- Short moves have 12 bits each: two in 3 bytes, the lower 12 bits first.
- Coefficients are read as numbers of 4 bits, the lower half of a byte first.

The picture goes in blocks of 8 × 8 pixels, row by row from the top left. The bits say how each one is made. A block can be cut into smaller ones, which have bits of their own and are done in turn, from left to right, then the lower ones. "Across" gives an upper and a lower half, "down" a left and a right half, "cross" four quarters.

Key frame in `IX`:

| Block | Bits |
|---|---|
| 8 × 8 | 00 across, 01 down, 10 cross, 110 coefficients, 111 long move |
| 8 × 4 (wide) | 0 down, 1 long move |
| 4 × 8 (high) | 0 across, 1 long move |
| 4 × 4 | 00 long move, 01 across, 10 down, 11 cross |
| 4 × 2 (wide) | 0 long move, 1 down |
| 2 × 4 (high) | 0 long move, 1 across |
| 2 × 2 | no bits, long move |

Other frames in `IX`:

| Block | Bits |
|---|---|
| 8 × 8 | 00 short move, 010 long move, 011 coefficients, 100 across, 101 down, 110 same as before, 1110 cross |
| 8 × 4 (wide) | 00 short move, 01 long move, 10 down, 11 same as before |
| 4 × 8 (high) | 00 short move, 01 long move, 10 across, 11 same as before |
| 4 × 4 | 00 short move, 01 long move, 100 same as before, 101 across, 110 down, 111 cross |
| 4 × 2 (wide) | 0 short move, 10 long move, 110 same as before, 111 down |
| 2 × 4 (high) | 0 short move, 10 long move, 110 same as before, 111 across |
| 2 × 2 | 0 short move, 10 long move, 11 same as before |

`IW`:

| Block | Bits |
|---|---|
| 8 × 8 | 0 cross, 10 long move, 11 coefficients |
| 4 × 4 | 0 long move, 1 cross |
| 2 × 2 | no bits, short move |

**Long move.** The number has 16 bits. X and Y here are the place of the 8 × 8 block in which the small block lies. A block is large if both sides have 4 pixels or more.

| Case | Source from | Column | Row | Turning |
|---|---|---|---|---|
| large block, key frame or `IW` | this picture | X + 128 − bits 7–14 | Y + a − bits 0–6 | two bits from the bits, and bit 15 as the lowest |
| large block, other frame | this picture if bit 15 is set, else the last one | X + 128 − bits 7–14 | Y + a − bits 0–6 | three bits from the bits |
| small block, key frame, or bit 15 is set | this picture | X + 63 − bits 0–6 | Y + 6 − bits 7–11 | bits 12–14 |
| small block, other frame, bit 15 isn't set | last picture | X + 31 − bits 0–5 | Y + 31 − bits 6–11 | bits 12–14 |

a is 0 for a block of 8 × 8 and 4 for other large ones. If the source is the last picture, a is 64. For large blocks a column outside the picture is moved by one width to the other side, in the same row. For small blocks it runs on into the row above or below.

**Short move in `IX`:** always from the last picture, and counted from the small block itself. The number walks along a square spiral: 0 is (1, 0), then (0, 0), (0, 1), (1, 1), (2, 1), (2, 0), (2, −1), (1, −1), (0, −1), (−1, −1), (−1, 0), (−1, 1), (−1, 2) and so on, column first, rows counted downwards.

**Short move in `IW`:** from this picture, counted from X and Y. Bits 1–3 are the turning. n = bit 0 × 256 + bits 4–7 in their place + (number >> 8). If n is below 96, the column is −2 − (n mod 12) and the row 6 − (n div 12). Otherwise m = n − 96, the column is 19 − (m mod 32), the row −2 − (m div 32), and one more is taken away if this is −8 or less.

**Turning.** The source area begins at the column and row given by the move. For 4 to 7 its width and height change places.

| Value | Meaning |
|---|---|
| 0 | plain copy |
| 1 | left and right changed |
| 2 | top and bottom changed |
| 3 | both changed |
| 4 | rows and columns changed, then both sides changed |
| 5 | the rows of the copy are the columns of the source, read from the bottom up |
| 6 | the rows of the copy are the columns of the source, the last column first |
| 7 | rows and columns changed |

**Coefficients.** Three blocks of 8 × 8 follow each other: brightness Y, then the colours U and V, both in full size. A block starts with a number of 8 bits with sign (first 4 bits are the upper half). The others follow in the zigzag order of JPEG:

| Code | Meaning |
|---|---|
| 0 | end, the rest is 0 |
| 1 | 5 zeros |
| 2, 3 | one zero, then 1 or −1 |
| 4, 5 | two zeros, then 1 or −1 |
| 6, 7 | three zeros, then 1 or −1 |
| 8 | 4 bits t follow: (t >> 2) + 1 zeros, then (t and 3) + 2 small numbers. They come in pairs; of the last pair only the first one is used if their number is odd |
| 9 | 4 bits t follow: (t >> 2) + 1 zeros, then (t and 3) + 1 numbers of 4 bits |
| 10 | one pair of small numbers |
| 11, 12, 13 | one, two or three numbers of 4 bits |
| 14 | one zero |
| 15 | one number of 8 bits with sign, upper half first |

A pair of small numbers has 4 bits, two for each number, the upper two first. 0, 1, 2 and 3 stand for 1, 2, −2 and −1. A number of 4 bits: 0 to 7 are 1 to 8 and 8 to 15 are −8 to −1 in ScummVM; in NihAV Game Tool 0 to 7 stand for themselves.

The numbers are multiplied with the two example tables of the JPEG standard, one for Y and one for U and V. They are changed by the quality q as in many JPEG programs: scale = 5000 / q below 50, otherwise 200 − 2q; each value becomes (value × scale + 50) / 100, but at least 8 and at most 255. After the inverse DCT of JPEG:

- red = Y + 128 + r with r = (16 × V + 8) / 10
- green = Y + 128 − r / 2 − U / 3
- blue = Y + 128 + 2 × U

The results are kept between 0 and 255.

**Speed.** ScummVM takes the samples of the first sound chunk, divided by 32, as the length of a frame, and 66 ms if there is no sound.

## Open questions and notes

- The readers disagree on blue: ScummVM adds 2 × U, NihAV Game Tool U / 3. The second would hardly give any blue, so the first is more likely.
- They also disagree on the numbers of 4 bits, see above. ScummVM's reading fits the format better, because a 0 would be a waste there.
- ScummVM doesn't expect `IW` in films. It uses this packing for single pictures.

## Sources

- Date: <https://en.wikipedia.org/wiki/China:_The_Forbidden_City>
- [ScummVM: video/hnm_decoder.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/hnm_decoder.cpp)
- [ScummVM: image/codecs/hnm.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/hnm.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
