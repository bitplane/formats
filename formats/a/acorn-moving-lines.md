---
id: acorn-moving-lines
name: "Moving Lines (Acorn Replay)"
also_known_as: ["ARMovie video format 1", "Moving Lines"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Acorn Computers"]
first_released: "<=1992"
date_basis: "sourced limit: colour tables of 12 October 1992 in the folder of the method on [RISC Disc 2](https://archive.org/details/cdrom-riscos-risc-disc-2)"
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

# Moving Lines (Acorn Replay)

The first packing method for the films of Acorn Replay. It goes through the picture in one long line and copies runs of pixels from the last picture or from the one just made.

## How to recognise it

A film in the [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md) format with the number 1 in the fifth line.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV](https://nihav.org/) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- NihAV, [`movinglines.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/movinglines.rs): a reader

## Samples

None recorded yet.

## Original software

- [Cineclips](https://archive.org/details/cdrom-riscos-cineclips), Oregan, 1995, for RISC OS: the player is in `EXTRAS/ARMOVIE/_ARMOVIE/MOVINGLINE`
- [RISC Disc 2](https://archive.org/details/cdrom-riscos-risc-disc-2), for RISC OS: `_ARMOVIE/MOVINGLINE`
- [Acorn User CD 7](https://archive.org/details/cdrom-riscos-au-cd7), 2000, for RISC OS: `_MOVIES/_ARMOVIE/MOVINGLINE`

None of them was opened for this page.

## Related formats

- [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md) is the file around it.

## Technical specification

The picture is a row of pixels, row after row from the top, without regard to the ends of rows. A pixel has 15 bits: red, green, blue or Y, U, V with 5 bits each, the first in the lowest place, see [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md).

The data are numbers of 2 bytes, low byte first. If the lowest bit is 0, the upper 15 bits are one pixel. If it is 1, the upper 15 bits are a code c:

| c | Meaning |
|---|---|
| 0x0000–0x47FF | copy from the last picture |
| 0x4800–0x72FF | copy from this picture |
| 0x7300 | end of the picture |
| 0x7301–0x77FF | run: the next 2 bytes are a pixel, which is written several times |
| 0x7800–0x7BFF | (c & 0x3FF) + 1 pixels stay as in the last picture |
| 0x7C00–0x7FFF | (c & 0x3FF) + 1 plain pixels follow |

For the first two and the run the length is (c & 0x3F) + 2.

**From the last picture:** i = c / 64, from 0 to 287. If i is 144 or more, add 1. The source lies (i mod 17) − 8 pixels to the right and (i / 17) − 8 rows further down than the present place.

**From this picture:** i = c / 64 − 288, from 0 to 171. The source lies (i mod 19) − 9 pixels to the right and 9 − (i / 19) rows further **up**. Pixels are copied one by one, so that a source can overlap with the target.

**Plain pixels** are packed with 15 bits each, without gaps. The bits come from numbers of 2 bytes, low byte first, the lowest bit first. The last of these numbers is filled up.

Each picture ends with the code 0x7300, that is the bytes 01 E6. The next one follows at once.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [`movinglines.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/movinglines.rs)
