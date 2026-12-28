---
id: eagle-eye-mysteries-animation
name: "Eagle Eye Mysteries animation (ANM)"
also_known_as: []
kinds: ["animation"]
extensions: ["anm", "a", "ani"]
mime_types: []
platforms: ["DOS"]
developers: ["Stormfront Studios"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Eagle Eye Mysteries animation (ANM)

The short films in the detective games for children Eagle Eye Mysteries (1993) and Eagle Eye Mysteries in London, by Stormfront Studios. The packing is the one of [DeluxePaint Animation](../d/deluxepaint-animation-anm.md), which has the same ending, but the file around it is different.

## How to recognise it

There is no signature. The file starts with a palette of 768 bytes, so none of them is above 63. A DeluxePaint Animation file starts with `LPF ` instead.

## Versions and variants

| Name | Use |
|---|---|
| `TITLE.ANM`, `CHAT.ANM` and so on | films |
| `ANIM` with two digits and `.A` | the same format |
| `SCRAPBK.ANI` | the same format, in the first game |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/eem/animation.cpp)

## Samples

- [CD-ROM with Peter Pan](https://archive.org/details/eagle-eye-mysteries-peter-pan-cd): `BOLT.ANM`, `TITLE.ANM` and `SCRAPBK.ANI`
- [Eagle Eye Mysteries in London](https://archive.org/details/msdos_Eagle_Eye_Mysteries_in_London_1994): `eagle2/BOLT.ANM` and `eagle2/MOVIE.ANM`
- [CD-ROM with Scooter's Magic Castle](https://archive.org/details/SCOOTCD): `BOLT.ANM`, `MOVIE.ANM`, `SCRAP.ANM`, `TRAVEL00.ANM` and others

## Original software

- [Eagle Eye Mysteries, with Peter Pan](https://archive.org/details/eagle-eye-mysteries-peter-pan-cd), the CD-ROM of 1994, for DOS
- [Eagle Eye Mysteries](https://archive.org/details/eagle-eye-mysteries), 1993, for DOS
- [Eagle Eye Mysteries in London](https://archive.org/details/msdos_Eagle_Eye_Mysteries_in_London_1994), 1994, for DOS
- [Eagle Eye Mysteries, with Scooter's Magic Castle](https://archive.org/details/SCOOTCD), the CD-ROM of 1994, for DOS

## Related formats

- [Eagle Eye Mysteries font (FNT)](../e/eagle-eye-mysteries-fnt.md)
- [DeluxePaint Animation ANM](../d/deluxepaint-animation-anm.md)

## Technical specification

Numbers have 2 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 768 | palette: red, green, blue for 256 colours, from 0 to 63 |
| 768 | 2 | number of frames |
| 770 | 2 | not used by the reader |
| 772 | 2 | height |
| 774 | 2 | width |
| 776 | 6 | not used by the reader |
| 782 | 2 each | size of each packed frame |
| | | the frames, one after the other |

A pixel is one byte, and rows go from the top. Each frame changes the one before it. The first starts from what is on the screen, or from an empty picture.

The commands go over the whole picture, not row by row:

| First byte | Meaning |
|---|---|
| 0 | a count and a value: repeat the value |
| 1 to 0x7F | copy this many bytes |
| 0x81 to 0xFF | leave (byte - 0x80) pixels as they are |
| 0x80 | a number of 2 bytes follows: up to 0x7FFF leaves that many pixels; 0x8000 to 0xBFFF copies (number - 0x8000) bytes; from 0xC000 a value follows and is repeated (number - 0xC000) times |

A frame ends with its data, or with a jump that would reach the end of the picture.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- In DeluxePaint Animation the number 0 after 0x80 ends a frame. This reader has no such rule: it moves on by 0 pixels.
- The reader allows at most 1024 frames.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Eagle_Eye_Mysteries>
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/eem/animation.cpp), [`eem.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/eem/eem.cpp) (names of files)
