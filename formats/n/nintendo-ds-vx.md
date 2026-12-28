---
id: nintendo-ds-vx
name: "VX video (Actimagine, Nintendo DS)"
also_known_as: ["Actimagine VX", "Actimagine Video Codec", "VXDS"]
kinds: ["video"]
extensions: ["vx"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Actimagine"]
first_released: "2005"
date_basis: "sourced: Nintendo's development kits had it from this year on"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# VX video (Actimagine, Nintendo DS)

Video of the French company Actimagine for games of the Nintendo DS. The method is a relative of H.264 with a tree of blocks and the same code tables for the differences. Its maker later called itself Mobiclip.

## How to recognise it

The file starts with the letters `VXDS`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), folder `src/input/decoders/vx`, files `mod.rs`, `video.rs` and `audio.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Final Fantasy III](https://archive.org/details/nds-final-fantasy-iii) (Square Enix, Nintendo DS)

[Wikipedia](https://en.wikipedia.org/wiki/Mobiclip) names this game among those with video by the maker. Whether it is this kind isn't known. The maker's encoder was not found on archive.org. It was not opened for this page.

## Related formats

- MobiClip video for later consoles is by the same maker.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `VXDS` |
| 4 | 4 | number of frames |
| 8 | 4 | width, up to 256 |
| 12 | 4 | height, up to 256 |
| 16 | 4 | frames in a second × 65,536 |
| 20 | 4 | quantiser q |
| 24 | 4 | samples of sound in a second |
| 28 | 4 | number of sound channels, up to 2 |
| 32 | 4 | size of the biggest frame |
| 36 | 4 | offset of the tables for sound: 3124 bytes for each channel |
| 40 | 4 | offset of a list of places to jump to |
| 44 | 4 | number of these places |
| 48 | | frames |

**Frame.** The size of all that follows (2 bytes), the number of sound blocks (2 bytes), the picture, and the sound blocks. The picture ends at a multiple of 2 bytes.

### Picture

The picture is read as single bits. They come from numbers of 2 bytes, low byte first, highest bit first. **ue** and **se** are the numbers of H.264 (Exp-Golomb codes): n zeros, a 1 and n more bits give the value 2ⁿ + bits − 1. For se the values 0, 1, 2, 3, 4 mean 0, 1, −1, 2, −2.

A pixel has Y, and each square of 2 × 2 pixels one U and one V. The colours are red = Y + 2v, green = Y − u / 2 − v, blue = Y + 2u with u = U − 128 and v = V − 128, limited to 0 to 255.

The picture is cut into squares of 16 × 16 pixels, row by row. A square is a tree of blocks. Each block starts with a kind (ue):

| Kind | What the block does |
|---|---|
| 0 | two halves side by side, each a block of its own, the left one first |
| 2 | two halves one above the other, the upper one first |
| 1, 9, 14 | copy with the expected vector from the last frame, the one before it, or the third last |
| 4, 5, 6 | copy from the same three frames. Two se numbers for x and y are added to the expected vector |
| 3 | copy from the last frame with other brightness: x, y, and changes of Y, U, V (se). x and y are the whole vector. The changes are doubled and added to each value |
| 7 | plane, with three se numbers for Y, U and V |
| 11 | guess from the neighbours for the whole block |
| 15 | guess from the neighbours for squares of 4 × 4 |
| 8, 13 | as 0 and 2, then differences for the whole block |
| 12, 20, 21 | as 1, 9, 14, then differences |
| 16, 17, 18 | as 4, 5, 6, then differences |
| 10, 23, 22, 19 | as 3, 7, 11, 15, then differences |

Differences are only allowed if both sides have at least 8 pixels. Halves of a block have at least 1 pixel for each U and V, so a side of 2 isn't cut.

**Vectors** count whole pixels. The expected vector is the same for all blocks of a 16 × 16 square: for x and y alone the middle one of three values, from the squares to the left, above, and above to the right. A square that doesn't exist in this frame has 0. What counts for a square is the vector of its last block of the kinds 1, 4, 5, 6, 9, 14 (and the same with differences), or 0 if there is none. For U and V the source place is halved and rounded down. The source must lie in the picture.

Before the first frame Y is 0 and U and V are 128.

**Guess for the whole block (11).** A number for Y (ue): 0 from above, 1 from the left, 2 mean, 3 plane. Then one for U and V: 0 mean, 1 from the left, 2 from above, 3 plane. The mean is that of the row above and that of the column on the left, each rounded, and then the rounded mean of both. At the edge of the picture only the other one counts, and in the top left corner it is 128. In a block with a side below 4 this kind does nothing.

**Squares of 4 × 4 (15).** For each square, row by row, comes a bit. 1 takes the expected mode. After 0 follow 3 bits; a number that is as big as the expected mode or bigger gets 1 added. The expected mode is the smaller one of the modes to the left and above in this block; squares outside the block don't count, and with neither it is 2. The modes 0 to 8 are those of H.264: from above, from the left, mean, down left, down right, vertical right, horizontal down, vertical left, horizontal up. The pixels to the upper right are always read as they are in memory, also if they aren't drawn yet in this frame. At the end comes the number for U and V as above.

**Plane.** First the pixel in the bottom right corner is set: the mean of the pixel above the block in the last column and the one left of the block in the last row, rounded up, plus twice the se number (0 in the kinds 11 and 15). The rest is filled by halving. All these means are rounded down:

1. The pixel in the last row at column w / 2 − 1 is the mean of the one left of the block and the corner.
2. The pixel in the last column at row h / 2 − 1 is the mean of the one above the block and the corner.
3. The pixel at column w / 2 − 1, row h / 2 − 1: in a square block, or one that is four times as wide as high or the reverse, the mean of pixel 1 and the one above the block in this column. Otherwise the mean of pixel 2 and the one left of the block in this row.
4. The same is done with the four quarters. A block with only one row or column is halved in one direction.

**Differences.** For each square of 8 × 8 pixels, row by row, comes a ue number. It is a place in this table:

`00 08 04 02 01 1F 0F 0A 05 0C 03 10 0E 0D 0B 07 09 06 1E 1B 1A 1D 17 15 18 12 11 1C 14 13 16 19`

The bits 0 to 3 of the entry say which of the four squares of 4 × 4 in Y have differences (top left, top right, bottom left, bottom right). Bit 4 stands for the squares of 4 × 4 in U and V, first U, then V.

A square of 4 × 4 is stored as in H.264 with CAVLC: number of values and of ones at the end (coeff_token), number of zeros, runs of zeros and the zigzag order. The code tables are the same. These things are different:

- The table for coeff_token is chosen by (left + above + 1) / 2, rounded down, where left and above are the numbers of values in the neighbours. A neighbour without differences or outside the picture counts as 0. For U and V there is one number for both, the rounded mean.
- The other values have a class c from 0 to 5 that starts with 0 in each square. n zeros and a 1 are read. If n is below 15, c bits b follow and v = n × 2ᶜ + b. Otherwise 11 bits follow and v = 15 × 2ᶜ + b. If v is above 2, 5, 11, 23, 47 for c = 0 to 4, c grows by 1. Then follows a bit for the sign (1 is minus), and the value is v + 1.
- There is no extra step for the first values of U and V.

Each value is multiplied by the factor of H.264 for q mod 6 (10, 13, 16 / 11, 14, 18 / 13, 16, 20 / 14, 18, 23 / 16, 20, 25 / 18, 23, 29 for places with both numbers even, one even, both odd), times 2 to the power of q / 6. The transform is that of H.264, first down the columns, then along the rows. (x + 32) / 64 is added to the picture.

### Sound

A block gives 128 samples of 16 bits. It uses linear prediction with 8 values. The tables at offset 36 are, for each channel: three lists with 64 entries of 8 numbers (2 bytes each), 8 numbers for the loudness (2 bytes each), 8 numbers to start with (4 bytes each) and the first loudness (4 bytes). How the blocks are read isn't described here; `audio.rs` shows it.

## Open questions and notes

- In the source the neighbours for the expected vector are called left, above and above left. But its rows are 18 entries apart, so that the places read are left, above and above right, as in H.264.
- The code tables were compared with those of H.264 in FFmpeg and are the same.
- This rests on one reader. No search for a second one was made.

## Sources

- Date and developer: <https://en.wikipedia.org/wiki/Mobiclip>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
