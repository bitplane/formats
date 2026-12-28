---
id: magic-lantern-diff
name: "Magic Lantern DIFF animation"
also_known_as: ["DIFF"]
kinds: ["animation"]
extensions: ["diff"]
mime_types: []
platforms: ["Amiga"]
developers: ["Terra Nova Development"]
first_released: "<=1994"
date_basis: "sourced limit: the demonstration animations of version 1.5 on Aminet, 13 April 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software", "specification"]
---

# Magic Lantern DIFF animation

An animation format of the Amiga program Magic Lantern. The first frame is stored whole, later ones as differences from an earlier one. Pictures can be made of bit planes or have one or three bytes for each pixel.

## How to recognise it

The first bytes are `44 49 46 46 48 A8 9A 61`, which is `DIFF` and a number. Four zeros follow.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/diff.rs`: a reader
- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=Magic_Lantern_DIFF), short

## Samples

- [ML-HAM6](https://aminet.net/pix/anim/ML-HAM6.readme) on Aminet, an animation with the player of version 1.5, April 1994; the same for other graphics cards: [ML-EGS](https://aminet.net/pix/anim/ML-EGS.readme), [ML-HAM8](https://aminet.net/pix/anim/ML-HAM8.readme), [ML-OPAL](https://aminet.net/pix/anim/ML-OPAL.readme), [ML-PICASSO](https://aminet.net/pix/anim/ML-PICASSO.readme), [ML-RETINA](https://aminet.net/pix/anim/ML-RETINA.readme), [ML-SPECTRUM](https://aminet.net/pix/anim/ML-SPECTRUM.readme)

## Original software

The program itself was not found; archive.org and Aminet were searched on 28 December 2026. The free player comes with the animations above. Magazines describe the program:

- [Australian Commodore and Amiga Review, February 1994](https://archive.org/details/Australian_Commodore_and_Amiga_Review_The_Volume_11_Issue_2_1994-02_Saturday_Magazine_AU)
- [Amiga Byte 50](https://archive.org/details/AmigaByte50), 1994, in Italian, on version 1.5
- [Amiga Byte 55](https://archive.org/details/AmigaByte55), 1995, in Italian, on version 2.0

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | signature |
| 8 | 4 | 0 |
| 12 | 4 | size of the header after this number, usually 30 |
| 16 | 2 | screen mode of the Amiga. With 8 bits for a pixel, 0x40 means that the picture is HAM8, where most pixels only change one part of the colour before them |
| 18 | 2 | width |
| 20 | 2 | height |
| 22 | 1 | bits for a pixel: 1, 2, 4, 6, 8 or 24 |
| 23 | 1 | time of a frame in 60ths of a second |

After the header come blocks: kind (4 bytes), size of the data (4 bytes) and the data.

| Kind | Data |
|---|---|
| 1, 7 | unknown |
| 6 | palette with 2 bytes for each colour, 4 bits each for red, green and blue in the lower 12 bits. It is used with up to 6 bits |
| 9 | palette with 3 bytes for each colour: red, green, blue. It is used with 8 bits |
| 10 | plain picture or plane |
| 11 | runs for the whole picture |
| 12 | runs for each column |
| 15 | plain plane |
| 20 | changes, one after the other |
| 21 | changes for each column |
| 22 | changes for each row |
| 25, 26 | a frame without changes |
| 30–32 | sound: samples of 8 bits with a sign |
| 65535 | end |

After the end stands a table of all blocks. It finishes with the number of blocks and the bytes `48 A8 9A 61`.

With fewer than 8 bits for a pixel, a block holds one plane, the lowest bit first, and a frame is ready when all planes have come. A plane has width / 8 bytes for each row, and the highest bit is the left pixel. With 8 bits both kinds occur: planes, if the first plain block is as big as one plane or if a block of kind 12 comes, and otherwise one byte for each pixel. With 24 bits a pixel has red, green and blue. The reader always takes a picture with 6 bits for HAM.

**Runs (kind 12).** The data starts with the size after unpacking (4 bytes). Each column is one byte wide and goes from top to bottom. A code byte from 1 to 126 means that so many bytes follow. From 128 to 255 the next byte is written 256 − code times. 127 is the end of the column, 0 does nothing. In kind 11 the codes are the same, and 127 ends the picture.

**Changes (kinds 20 to 22).** The first byte tells which earlier picture is changed, see below. The second tells how wide an element is: 0, 1 or 3 for 1, 2 or 4 bytes. Then:

- **Kind 20:** pairs of a number of elements to skip and a number of elements that follow. 0xFF 0x00 is followed by the same two numbers with 2 bytes each. 0xFF 0xFF is the end.
- **Kind 21:** the same pairs, but they go down a column that is one element wide, and count rows. 0xFF ends the column, and the byte after it tells how many elements to go to the right.
- **Kind 22:** the same pairs along a row. 0xFF ends the row, and the byte after it tells how many rows to go down.

**What is changed.** With up to 6 bits there are two pictures that are drawn in turn. If the first byte is 0, the last frame is copied first and then changed. Otherwise the frame before the last one is changed. With 8 and 24 bits it is different: 0 stands for the last picture of kind 10 that has one byte or more for each pixel, any other number for the last frame.

## Open questions and notes

- The reader has no code for kind 11. The words about it are from the description, which has only the kinds 6, 9, 11, 12, 22 and 65535.
- Both are by the same person, so this rests on one view of the format.
- What the two values of the first byte do is how the reader works. The description doesn't mention this byte.

## Sources

- Date, maker: [ML-HAM6 on Aminet](https://aminet.net/pix/anim/ML-HAM6.readme)
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
- [description](https://wiki.multimedia.cx/index.php?title=Magic_Lantern_DIFF)
