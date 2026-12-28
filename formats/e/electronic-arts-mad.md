---
id: electronic-arts-mad
name: "Electronic Arts MAD"
also_known_as: ["MAD", "EA MAD", "Madcow"]
kinds: ["video"]
extensions: ["mad"]
mime_types: []
platforms: ["Windows", "PlayStation 2", "game consoles"]
developers: ["Electronic Arts"]
first_released: "<=1998"
date_basis: "sourced limit: [Need for Speed III](https://archive.org/details/need-for-speed-iii-hot-pursuit-cdrom) is of 1998; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) says that it uses the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation", "platform"]
---

# Electronic Arts MAD

A way of packing pictures in true colour in an [Electronic Arts film](../e/electronic-arts-film.md). It uses the codes of MPEG-1, and can copy parts from the last picture and make them lighter or darker.

## How to recognise it

Blocks `MADk`, `MADm` and `MADe` in the film file.

## Versions and variants

- `MADk`: whole picture
- `MADm`: picture with changes
- `MADe`: picture with changes, which no later picture builds on

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`eamad.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eamad.c) and [`eaidct.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eaidct.c): reader
- The codes are those of the standard ISO/IEC 11172-2 (MPEG-1 video)

## Samples

- [MPlayer samples: ea-mad](http://samples.mplayerhq.hu/game-formats/ea-mad/): `NFS3Title.mad`, `NFS4Demo1.mad`, `NFS5Ch6.mad`, `NFS6LogoE.mad`, `THX_logo.mad` and others

## Original software

- [Need for Speed III: Hot Pursuit](https://archive.org/details/need-for-speed-iii-hot-pursuit-cdrom), 1998, for Windows
- [Need for Speed: Hot Pursuit 2, demo](https://archive.org/details/nfs-hot-pursuit-2-demo), October 2002, for Windows
- [Demos of Need for Speed](https://archive.org/details/need-for-speed-demo-coll-windows), a collection for Windows, with the demo of the third part
- [FIFA 99, German demo](https://archive.org/details/fifa-99-demo-windows-ger), for Windows

## Related formats

- [Electronic Arts film](../e/electronic-arts-film.md): the file around it
- [Electronic Arts TGQ](../e/electronic-arts-tgq.md): describes the transform

## Technical specification

Numbers have the low byte first. Places count from the start of the data, after name and size of the block.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 6 | unknown |
| 6 | 2 | time of a picture in milliseconds |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 1 | unknown |
| 13 | 1 | factor q |
| 14 | 2 | unknown |
| 16 | | bits |

The data is taken as numbers of 2 bytes with the low byte first, and the bits of each are read from the highest to the lowest.

The parts of 16 × 16 pixels go from left to right and from top to bottom. Each has six squares of 8 × 8: four of brightness (top left, top right, bottom left, bottom right), then Cb, then Cr. In `MADk` all six are new. In the others the part starts with:

| Bits | Meaning |
| --- | --- |
| `1` | all six squares are copies |
| `01` | 6 bits follow, the lowest one for the first square: 1 is a copy, 0 is new |
| `00` | all six are new |

After the first two come x and y of the copy. Each such number is stored as: `0` for 0, `10` and 4 bits n for n + 1, `11` and 4 bits n for n − 16.

**Copied square.** A number in the same form is read and doubled. It is added to all 64 pixels of the square from the last picture, moved by x and y. For Cb and Cr x and y are halved. If there is no last picture, brightness is 0 and the colours are 128.

**New square.** The first number has 8 bits, signed, and 128 is added. The others have the codes for run and level of MPEG-1 in zigzag order, up to the end code `10`. After the code for "escape" they differ from MPEG-1: first the level with 10 bits, signed, then the run with 6 bits.

**Factors.** M is the standard table for key pictures in MPEG-1 and A the table named on [Electronic Arts TGQ](../e/electronic-arts-tgq.md).

- first number: × (A[0] × M[0] / 2048)
- others: f = (A × M × q + 32) / 1024. The amount of the number is multiplied by f and divided by 16, less 1, and then made odd by setting the lowest bit. The sign comes afterwards

The transform back is the one described on [Electronic Arts TGQ](../e/electronic-arts-tgq.md).

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: [Need for Speed III](https://archive.org/details/need-for-speed-iii-hot-pursuit-cdrom) is of 1998; the [list of games in the MultimediaWiki](https://wiki.multimedia.cx/index.php/Electronic_Arts_Formats) says that it uses the format
- [`eamad.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eamad.c)
- [`eaidct.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/eaidct.c)
