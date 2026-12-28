---
id: lord-of-the-rings-av
name: "AV film (The Lord of the Rings)"
also_known_as: ["LotR AV"]
kinds: ["animation"]
extensions: ["av"]
mime_types: []
platforms: ["DOS"]
developers: ["Interplay"]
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
needs: ["date", "samples"]
---

# AV film (The Lord of the Rings)

Films from a game of The Lord of the Rings by Interplay. Each frame is made of 28 × 18 squares that are new or copied from anywhere in this or the last picture.

## How to recognise it

There is no signature. The file starts with 768 bytes of palette.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/lotr_av.rs`: a reader

## Samples

None recorded yet.

## Original software

- [J.R.R. Tolkien's The Lord of the Rings, Vol. I](https://archive.org/details/lord-of-the-rings-volume-1-mr-abandonware) (Interplay, DOS): the floppy and the CD-ROM version, each with its original files
- [Vol. I, floppy disks](https://archive.org/details/000733-TheLordOfTheRingsVol1) (1990)
- [Vol. II: The Two Towers](https://archive.org/details/TTOWERS) (1992, DOS)
- [Vol. II, floppy disks](https://archive.org/details/001215-TheLordOfTheRingsVol2TheTwoTowers) (1992)

It isn't known which edition has the films; the CD-ROM version of the first game is the likely one. None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The picture has 224 × 144 pixels.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 768 | palette, red, green, blue up to 63 |
| 768 | 9516 | sound for the first 13 frames |
| 10,284 | | frames up to the end of the file |

**Frame:**

1. 732 bytes of sound: 8 bits without a sign, one channel, 11,025 samples in a second. This sound belongs to the frame 13 later
2. 504 numbers of 2 bytes, one for each square of 8 × 8 pixels, from left to right and from top to bottom
3. for each square with the number 0xFFFF its 64 pixels, row by row

Any other number is the place from which the square is copied:

- column = number modulo 224
- row = (number / 224) / 2
- the lowest bit of number / 224 tells the picture. In the first, third, fifth … frame 1 means the frame before and 0 this one. In the second, fourth … frame it is the other way round

So the bit names one of two picture buffers that are used in turn. The new squares are all put in place first, then the copies are made in order. A copy inside this frame goes pixel by pixel from the top left, so it can take pixels that it has just written.

A frame lasts as long as 732 samples, about 1/15 of a second.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
