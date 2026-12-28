---
id: acorn-linepack
name: "LinePack (Acorn Replay)"
also_known_as: ["ARMovie video format 800"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Henrik Bjerregaard Pedersen"]
first_released: "<=1995"
date_basis: "sourced limit: the date of the program for it on a CD, 12 September 1995"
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

# LinePack (Acorn Replay)

A packing method for the films of Acorn Replay with runs, small patterns and copies from the last picture. It needs no bit reading and is fast to unpack.

## How to recognise it

A film in the [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md) format with the number 800 in the fifth line.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV](https://nihav.org/) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- NihAV, [`linepack.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/linepack.rs): a reader

## Samples

None recorded yet.

## Original software

- [CineClips](https://archive.org/details/cdrom-riscos-cineclips), Oregan Software Developments, 1995, for RISC OS. The folder `EXTRAS/ARMOVIE/_ARMOVIE/DECOMP800` has the programs that pack and unpack this format: [`COMPRESS`](https://archive.org/download/cdrom-riscos-cineclips/CINECLIPS.iso/EXTRAS%2FARMOVIE%2F_ARMOVIE%2FDECOMP800%2FCOMPRESS) (1,828 bytes) and [`DECOMPRESS`](https://archive.org/download/cdrom-riscos-cineclips/CINECLIPS.iso/EXTRAS%2FARMOVIE%2F_ARMOVIE%2FDECOMP800%2FDECOMPRESS) (900 bytes)

## Related formats

- [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md) is the file around it.

## Technical specification

The picture is a row of pixels, row after row from the top, without regard to the ends of rows. It is finished when all are there; there is no code for the end, and the next picture follows at once. A pixel has 15 bits as told in [Acorn Replay (ARMovie, RPL)](../a/acorn-replay.md).

The data are numbers v of 2 bytes, low byte first. If the highest bit is 0, v is a pixel. Otherwise the next 3 bits are a code, and n is the lowest 12 bits:

| Highest 4 bits | Meaning |
|---|---|
| 8 | n pixels stay as in the last picture |
| 9 | copy: x = (v & 7) − 4, y = ((v >> 3) & 7) − 4, length (v >> 6) & 63. The source is in the last picture, x pixels to the right and y rows down. If both are 0, it is the row above in the **new** picture |
| A | run: one pixel follows and is written n times |
| B | n plain pixels follow |
| C | pattern with length v & 0xFF: four pixels a, b, c, d follow, then for each 8 pixels, or the rest, a number of 2 bytes. Its lowest 2 bits choose the first pixel, and so on |
| D | two pixels follow, which are written in turn n times each, 2n in all |
| E, F | unknown |

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: [CineClips CD](https://archive.org/details/cdrom-riscos-cineclips), 1995, on archive.org: folder `EXTRAS/ARMOVIE/_ARMOVIE/DECOMP800`
- [`linepack.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/linepack.rs)
- [MultimediaWiki, "ARMovie"](https://wiki.multimedia.cx/index.php/ARMovie): the author
