---
id: hudson-hvqm4
name: "Hudson HVQM4 (H4M)"
also_known_as: ["H4M", "HVQM4"]
kinds: ["video"]
extensions: ["h4m"]
mime_types: []
platforms: ["Nintendo GameCube", "Wii"]
developers: ["Hudson Soft"]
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

# Hudson HVQM4 (H4M)

A format for films in games of the GameCube and the Wii, for example Mario Kart Wii. Pictures are built from squares of 4 × 4 pixels. Most of them are made of an average and a few small patterns, which are cut out of the picture itself.

## How to recognise it

The text `HVQM4 1.3` or `HVQM4 1.5` at the start, filled with 0 to 16 bytes.

## Versions and variants

- 1.3 and 1.5. They differ in how the colours are moved, see below
- The older [Hudson HVQM2](../h/hudson-hvqm2.md) for the Nintendo 64

## What opens it

| Program | What it does |
|---|---|
| [h4m-rs](https://github.com/rowanG077/h4m-rs) | library in Rust that unpacks pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- h4m-rs, [`entropy.rs`](https://github.com/rowanG077/h4m-rs/blob/625a2e00dd7217606bd7f801f3cbcc8c96f795c6/src/entropy.rs), [`video.rs`](https://github.com/rowanG077/h4m-rs/blob/625a2e00dd7217606bd7f801f3cbcc8c96f795c6/src/video.rs), [`transform.rs`](https://github.com/rowanG077/h4m-rs/blob/625a2e00dd7217606bd7f801f3cbcc8c96f795c6/src/video/transform.rs) and [`motion.rs`](https://github.com/rowanG077/h4m-rs/blob/625a2e00dd7217606bd7f801f3cbcc8c96f795c6/src/video/motion.rs): reader
- Wii-Kaitai, [`hvqm4.ksy`](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/media/hvqm4.ksy): description of the file
- PNGCrushCS, [notes on HVQM](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/hvqm-container-spec.md): description of the file

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 16 | name |
| 16 | 4 | size of this head, 68 |
| 20 | 4 | size of the rest |
| 24 | 4 | number of groups |
| 28 | 4 | number of pictures |
| 32 | 4 | number of pieces of sound |
| 36 | 4 | microseconds for a picture |
| 40 | 4 | size of the largest piece |
| 44 | 4 | unknown |
| 48 | 4 | size of a piece of sound |
| 52 | 2, 2 | width, height, multiples of 8 |
| 56 | 1, 1 | how much smaller the colours are, across and down: 2 or 1 |
| 58 | 2 | mode, unknown |
| 60 | 4 | sound: channels, bits, kind, number of further tracks (1 each) |
| 64 | 4 | samples in a second |

**Group**, one after the other from offset 68: size of the group before (4), size of this group (4), number of pictures (4), number of pieces of sound (4), 0x01000000 (4). Then come the pieces.

**Piece:** 0 sound or 1 picture (2), kind (2), size of the data (4), data. Kinds of picture: 0x10 whole (I), 0x20 from the last one (P), 0x30 from two (B).

The data of a **picture** starts with its number (4): its place in the group in the order of showing. The rest is:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | shift a, 0 to 8 |
| 1 | 1 | shift c |
| 2 | 6 | I: 2 unknown bytes, then x and y of the pattern field (2 each). P and B: bits of a movement for the first source (across, down), then for the second one (1 each), then 2 unknown bytes |
| 8 | 4 × n | places of n streams, counted from 8 + 4 × n. I: n is 16, others 17 |

A **stream** is its size (4) and then its bytes. Bits are read from the highest one.

| Stream | I | P and B |
| --- | --- | --- |
| 0, 1 | kinds of the squares and runs of zeros, brightness | same |
| 2, 3 | the same for the colours | same |
| 4, 5, 6 | averages, factors and plain bytes for Y | same |
| 7, 8, 9 | the same for U | same |
| 10, 11, 12 | the same for V | same |
| 13, 14 | runs of zeros for the averages of Y and U | movement across and down |
| 15 | the same for V | sources of the parts |
| 16 | – | mark for plain copies |

**Codes.** The streams 0, 1, 4, 5 and, for P and B, 13 and 15 start with a Huffman tree. Read a bit: 0 is a leaf and 8 bits with its value follow. 1 is a branch: first all of the branch for bit 0, then that for bit 1. If the stream is empty, the only value is 0. The trees also serve the same kind of stream of the colours. The tree of stream 1 is used for all runs of zeros, that of 13 for both directions, that of 15 for 16 as well. The values of trees 4 and 13 have a sign. Those of tree 4 are shifted to the left by a, those of tree 5 by 2.

- *Average:* read values and add them up as long as the value is −128 or 127 (shifted by a).
- *Run* in streams 15 and 16: add up values as long as the value is 255.
- *With zeros:* if the value is 0, a run r follows from the other stream, and the next r values are 0 too.

**Whole pictures.**

1. Kinds of all squares of Y, row by row, with zeros. Then those of the colours: one value for each square, U in the lower 4 bits and V in the upper ones.
2. Averages of Y, then U, then V, with zeros. Each is the value read plus a guess, in 8 bits. For the first square of a row the guess is the average of the square above. For the others it is (left + above right + 1) / 2, where *above right* belongs to the square itself: it is the one above the square that is guessed. Outside of the picture 127 is taken, so also above the first row.
3. The pattern field: averages of Y divided by 16, cut out at the place of the head. It is 70 wide and 38 high, or 38 × 70 if the picture is higher than wide. If the picture has fewer squares, they are mirrored once at the right and lower edge, and the rest is 0. The field stays for the squares in later P and B pictures.
4. The squares, row by row, Y then U then V:

| Kind | Square |
| --- | --- |
| 0 | soft, from the averages around it |
| 1 to 5 | average with this many patterns |
| 6 | 16 plain bytes |
| 8 | one value, the average |

*Soft square.* t, b, l and r are the averages above, below, left and right. If such a square isn't of the kind 0 or 8 or lies outside, the own average d is taken. With the weights w = 2, 0, −1, −1 for the distances 0 to 3:

value at (x, y) = ((8 − w[y] − w[3−y] − w[x] − w[3−x]) × d + w[y] × t + w[3−y] × b + w[x] × l + w[3−x] × r + 4) / 8

More than 255 becomes 255, and so does a negative sum.

*Patterns.* A pattern has 2 of the plain bytes, high byte first:

| Bits | Meaning |
| --- | --- |
| 0–5 | place in the pattern field along its longer side |
| 6–10 | place along its shorter side |
| 11 | step along the longer side: 1 or 2 |
| 12 | step along the shorter side: 1 or 2 |
| 13–14 | small addition e |
| 15 | negative |

The 4 × 4 values p are taken from the field with these steps. Let f start at 0 for each square. For each pattern: add a value of the factor stream to f. With s = largest − smallest p, let q = (4096 / (s × 16)) × 16, rounded down, or 0 if s is 0. For negative patterns take −q. Add (f + e) × q × p to the sum of each pixel. At the end m is the average of the 16 sums, rounded down, and the pixel is (sum + (d << c) − m) >> c, held between 0 and 255.

**P and B pictures.** The picture is cut into parts of 8 × 8 pixels. In a part the four squares come in the order top left, bottom left, bottom right, top right. The colours have one square, or two (top, bottom) if they are only halved across.

First, for all parts, row by row:

1. The source: 0 none (as in a whole picture), 1 the first one, 2 the second one. Stream 15 begins, after its tree, with 2 bits for the source and a run of parts for which it is valid. When it is used up, a bit follows: 0 goes on 0 → 1 → 2 → 0, 1 goes back. Then a new run.
2. If there is a source: whether the part is a plain copy. Stream 16 begins with a bit (1 plain copy) and a run. After each run it changes. Only parts with a source count.
3. Without a source: an average for each square, added to the last one of this colour plane. It starts at 127, also after every part with a source.
4. The kinds of the squares, with zeros, except for plain copies, where they are 0. For the colours one value holds U and V.

Then the parts are built, row by row. Parts without a source are as above. The pattern field is that of the last whole picture. For a soft square, the squares outside and those that have a source give the own average.

*Sources.* The first one is the last I or P picture, for B the one before it. The second one is the I or P picture that follows in showing. For P it is the **picture that is just being built**.

*Movement.* When the source is another one than for the last part with a source, the movement is set to 0. Then for each direction, with n bits from the head: read a value of the tree, shift it by n, add n more bits, and add this to the movement. If it is not between −32 × 2ⁿ and 32 × 2ⁿ − 1, add or subtract 64 × 2ⁿ. It counts in half pixels. For smaller colour planes it is halved, rounded down. At half places the 2 or 4 pixels are averaged and rounded up from the half. In 1.3 the movement of Y tells for all planes whether it is a half place, in 1.5 the halved one.

| Kind | Square with a source |
| --- | --- |
| 0 | copy |
| 1 to 5 | copy with one pattern less than the number |
| 6 | 16 plain bytes |

A copy from the picture that is being built goes pixel by pixel, so it can repeat what it has just written.

*Copy with patterns.* The field is made of the upper 4 bits of the brightness of the source. Its corner is the moved place of the part, minus 32 along the longer side and 16 along the shorter one. The sums and m are as above. Then an average g and a second one h are read from the averages, both shifted back by a. With k the average of the copied square (rounded) and z = 4096 / (largest − smallest copied pixel), or 0:

pixel = copied + ((sum + (g << c) − m + (copied − k) × h × z) >> c), held between 0 and 255.

## Open questions and notes

- The sound is IMA ADPCM, plain, DPCM or an own packing by Nintendo. It isn't described here.
- The layout of the pictures rests on one reader. The file layout is the same in all three sources.

## Sources

- Date: no source
- [`entropy.rs`](https://github.com/rowanG077/h4m-rs/blob/625a2e00dd7217606bd7f801f3cbcc8c96f795c6/src/entropy.rs)
- [`video.rs`](https://github.com/rowanG077/h4m-rs/blob/625a2e00dd7217606bd7f801f3cbcc8c96f795c6/src/video.rs)
- [`transform.rs`](https://github.com/rowanG077/h4m-rs/blob/625a2e00dd7217606bd7f801f3cbcc8c96f795c6/src/video/transform.rs)
- [`motion.rs`](https://github.com/rowanG077/h4m-rs/blob/625a2e00dd7217606bd7f801f3cbcc8c96f795c6/src/video/motion.rs)
- [`hvqm4.ksy`](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/media/hvqm4.ksy)
- [notes on HVQM](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/hvqm-container-spec.md)
