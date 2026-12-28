---
id: psygnosis-pmm
name: "PMM video (Psygnosis)"
also_known_as: ["Psygnosis MultiMedia", "PXMT"]
kinds: ["animation"]
extensions: ["pmm"]
mime_types: []
platforms: ["Windows"]
developers: ["Psygnosis"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the Windows version of Area 51"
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

# PMM video (Psygnosis)

Films with 15-bit colours used in games such as Area 51 and Maximum Force. Squares are divided from 8 × 8 down to single pixels, and a square can change just one or two of the three colour parts.

## How to recognise it

The file starts with `PIFF` or `BIFF`. `PXMT` stands at offset 8 and `PXMH` at 12.

## Versions and variants

`PIFF` and `BIFF` are read in the same way. The byte order is found from the size of the head: read with the high byte first it must be smaller than 0x1000, otherwise the low byte comes first.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/pmm.rs`: a reader

## Samples

- FFmpeg's sample collection, [`krazy-ivan-pmm`](https://samples.ffmpeg.org/game-formats/krazy-ivan-pmm/)
- [dexvert samples: psygnosisMultiMedia](https://sembiance.com/fileFormatSamples/video/psygnosisMultiMedia/)
- The [demo of Krazy Ivan](https://archive.org/details/IVANDEMO) and the [CD of Area 51](https://archive.org/details/area-51-1996-windows-95) have `.PMM` films, by their file lists

## Original software

- [Krazy Ivan Demo](https://archive.org/details/IVANDEMO) (1996)
- [Krazy Ivan](https://archive.org/details/KRAZYIVAN_ITA) (PC, Italian edition, 1996)
- [Area 51](https://archive.org/details/area-51-1996-windows-95) (Windows 95, 1996)
- [Maximum Force](https://archive.org/details/maximum-force-1997-windows-95) (Windows 95, 1997)

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PIFF` or `BIFF` |
| 4 | 4 | size of the file less 8 |
| 8 | 4 | `PXMT` |
| 12 | 4 | `PXMH` |
| 16 | 4 | size of the head, at least 0x38 |
| 20 | 2 | version |
| 22 | 2 | flags |
| 24 | 2 | width / 8 |
| 26 | 2 | height / 8 |
| 28 | 4 | 8 and 8, the size of a square (2 bytes each) |
| 32 | 2 | frames in a second × 256 |
| 34 | 2 | number of frames |
| 36 | 4 | size of the largest frame |
| 40 | 32 | description |
| 72 | 2 | samples in a second, 0 = no sound |
| 74 | 1 | packing of the sound |
| 75 | 1 | channels |

The parts start 20 bytes plus the size of the head after the start of the file. Each has a name (4 letters), the size of its data (4 bytes) and the data:

| Name | Data |
|---|---|
| `BODY` | a frame |
| `AUDO` | sound |
| `CLUT` | up to 256 colours of 2 bytes, **always** with the low byte first |
| `FRAM` | width, height and an unknown number (4 bytes each), then a byte for each pixel, a number in the `CLUT` |
| `YCCF` | colours are brightness and colour difference: nine factors, see below |

**Colours.** A pixel has 15 bits: red in the lowest five, green above it, blue in the highest five. In `CLUT` red is the highest, according to the reader. After a `YCCF` the highest five bits are the brightness y, the middle ones u + 16 and the lowest ones v + 16. Then red = y × f0 + u × f1 + v × f2, green the same with f3 to f5, blue with f6 to f8, cut to 0 to 31. `YCCF` has the nine factors with 4 bytes and two more numbers (size 0x2C) or with 8 bytes (size 0x48), as floating-point numbers. If the size is another one, the factors are 1.007874, 1.413568, 0; 1.128063, −0.55146, −0.347051; 1.007874, 0, 1.787011.

**Frame.** `BODY` starts with two offsets of 2 bytes, from the start of its data: the steps, then the pixels. The steps are bits. The lowest bit of a byte comes first; in files with the high byte first the steps are numbers of 4 bytes, so each group of four bytes has to be turned round before.

For each square of 8 × 8, from left to right and from top to bottom:

1. Three bits, the first one the highest, tell what changes: 1 = lowest colour part, 2 = middle, 4 = highest, or a sum of them. With 0 the square stays as it was.
2. One bit: 0 = one pixel value for the whole square, 1 = the four squares of 4 × 4 follow (top left, top right, bottom left, bottom right).
3. For a square of 4 × 4 again one bit: 0 = one value, 1 = four squares of 2 × 2.
4. For a square of 2 × 2 one bit: 0 = one value, 1 = four values, one for each pixel.

The new value is put in with OR, after the parts that change were set to 0. The other parts of a pixel stay as they were.

**Values.** If the first byte is 0x80 or more, a second one follows, and the value is (first − 0x80) × 256 + second, in both byte orders. Otherwise the byte is a short form that sets one part:

| Byte | Meaning |
|---|---|
| 0–31 | the highest part is this number |
| 32–63 | the middle part is byte − 32 |
| 64–95 | the lowest part is byte − 64 |
| 96 | no change |

If exactly two parts change, the range that belongs to the part that doesn't change sets **both** others to the same number. In the square of 8 × 8 with one value the parts that weren't named are 0. In smaller squares they keep what they had in the value before; at the start of each square of 8 × 8 this value is 0.

**Sound.** Packing 0 is 16 bits with a sign, 1 is 8 bits with a sign. 2 has a table of 256 steps for a byte, as with µ-law, in the reader's source. 3 has blocks of 16 bytes: a number s and 30 half bytes, the lower half first. Each half byte is a number from −8 to 7 that is multiplied by 2<sup>s</sup> and added to the last sample. With two channels blocks take turns, the left one first.

## Open questions and notes

- `FRAM` leaves colours with red in the highest part in the picture that a later `BODY` changes, while `BODY` has red in the lowest. So the two don't fit together in the reader. That may be a slip.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Area_51_(1995_video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
