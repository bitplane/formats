---
id: tmm-fractal-video
name: "TMM-Frac video (Total Multimedia)"
also_known_as: ["TMM Fractal Video", "TMM-Frac"]
kinds: ["video"]
extensions: ["xxx"]
mime_types: []
platforms: ["DOS"]
developers: ["Total Multimedia"]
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
needs: ["date", "samples", "original software"]
---

# TMM-Frac video (Total Multimedia)

Video of 320 × 200 pixels that is built up by a fractal method: blocks are copied from places twice as large in the same picture, and repeating this lets the picture appear.

## How to recognise it

The file starts with the bytes BF 0E 7C 00 7C 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/tmmfrac.rs`: a reader

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Total Multimedia and for fractal video on CD-ROM. The maker's [SoftVideo Sampler](https://archive.org/details/cdrinc_Total_Multimedia_SoftVideo_Sampler_December_1991) of December 1991 has no `.xxx` file.

## Related formats

- [PH video (Total Multimedia)](../t/total-multimedia-ph.md) is another film format of the maker.

## Technical specification

Numbers have the low byte first. The file consists of blocks of 63,488 bytes. Each starts with:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x007C0EBF |
| 4 | 2 | 0x7C, in the last block 0 |
| 6 | 2 | a number n |

In the first block the number of the first colour stands at 0x4A, the number c of colours at 0x4B, and the parts start at 0x56 + 3c, probably after a palette. There are 2 × (n − 1) of them. In the other blocks the parts start at 8, and there are 2n.

**Part.** Flags (2 bytes), kind (2 bytes), and two more numbers. For kind 0x0C, a picture, the second one is the size of the part with this head, and the first is unknown. For all other kinds the first one is the size.

| Kind | Data |
|---|---|
| 0x0C | after the head 2 unknown bytes, then a picture |
| 0x700 | sound: 8 bits without a sign, one channel, 22,050 samples in a second |

### Picture

**Planes.** There is a plane for green with 320 × 200 values, and one each for red and blue with 160 × 100 values, so that 2 × 2 pixels share a value. For the numbers below, red and blue lie side by side in one field of 320 × 200: red on the left half, blue on the right half, and only the upper 100 rows are used.

**Blocks.** Everything is done in blocks of 4 × 4 values, 6000 of them: 4000 for green, then 1000 for red, then 1000 for blue. Green goes in squares of 16 × 16, from left to right and from the top. A square has four quarters of 8 × 8 (top left, top right, bottom left, bottom right), and each quarter four blocks in the same order. The last 8 rows are done in pieces of 16 × 8 with two such quarters. Red and blue go in pieces of 16 × 8 too, and their last 4 rows in pieces of 8 × 4 with two blocks.

**Flags** of the part:

| Bit | Meaning |
|---|---|
| 0 | the same data are used 16 times, one after the other |
| 2 | after each pass the new picture becomes the old one, from which the next is made. Without this bit the old one stays the base also for the next frame |
| 3 | no data; the last picture stays |

**Data.** First a number of vectors (2 bytes, up to 16) and the vectors: 2 bytes each with a sign, distances in a field with 320 values in a row. Then bits follow, the lowest bit of a byte first; numbers have their lowest bit first too. For each block 3 bits are read:

| Code | Meaning |
|---|---|
| 0–3 | fractal copy: brightness s (7 bits) and source (14 bits). 1 is mirrored left to right, 2 top to bottom, 3 both |
| 4 | n (5 bits): n + 1 blocks are taken unchanged from the old picture |
| 5 | a bit and the number of a vector (4 bits). If the bit is 1, n follows (8 bits), and the code is for n + 2 blocks, otherwise for one. They are copied from the old picture at the distance of the vector |
| 6 | go on at the next full byte. 16 plain values, row by row |
| 7 | 4 bits with a second code follow |

| Second code | Meaning |
|---|---|
| 0–7 | fractal copy for four blocks, that is 8 × 8 values, see below |
| 12 | a bit. After 0 comes n (8 bits) for n + 33 blocks, after 1 comes n (16 bits) for n + 289 blocks. They are taken unchanged from the old picture |
| 15 | go on at the next full byte. A place in the field (16 bits) and 4 values for the 2 × 2 values there. The block isn't finished by this |

**Fractal copy.** The source is a square with sides twice as long as the block in the **old** picture, in the field that the block belongs to. Only every second value of every second row is used. For source i the top left corner is at column 2 × (i mod 160), row 2 × (i / 160). Each value j is changed to (s − 64) × 4 + (3j + 2) / 4, the division rounded down, limited to 0 to 255.

With **8 × 8** values the data start at the next full byte: s (7 bits), a bit r, source (14 bits) and a number k (2 bits). The code tells the place of the source for column x and row y of the block:

| Code | Column in the source | Row in the source |
|---|---|---|
| 0 | x | y |
| 1 | 7 − x | y |
| 2 | x | 7 − y |
| 3 | 7 − x | 7 − y |
| 4 | y | x |
| 5 | 7 − y | x |
| 6 | y | 7 − x |
| 7 | 7 − y | 7 − x |

These are places among the values that are used, so the real distance is twice as long. If r is 1, block k of the four is made better afterwards: 3 more bits are read with the codes 0 to 6 from above, each for one block only. After code 4 the reading goes on at the next full byte, and no number follows. After code 5 the bit must be 0.

Before the first frame all values are 0xAB.

## Open questions and notes

- The tool uses the values of the planes as red, green and blue without any change.
- The tool shows 15 frames in a second.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
- [MultimediaWiki: TMM-Frac](https://wiki.multimedia.cx/index.php/TMM-Frac): used on interactive discs in the time of DOS
