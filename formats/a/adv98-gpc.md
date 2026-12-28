---
id: adv98-gpc
name: "PC-98 GPC (GPC, GPA)"
also_known_as: ["Adv98 GPC", "IDES GPC", "PC98 GPCFILE", "PC98 GPAFILE"]
kinds: ["raster", "animation"]
extensions: ["gpc", "gpa"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["idesGPC"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PC-98 GPC (GPC, GPA)

Pictures (GPC) and animations (GPA) in 16 colours for games on the Japanese NEC PC-98 computer. Most PC-98 games by FairyTale use them. Tools name the format in different ways: GARbro calls the engine Adv98, and dexvert calls the pictures IDES GPC.

## How to recognise it

The file starts with `PC98)GPCFILE` or `PC98)GPAFILE`, three spaces and a zero byte.

## Versions and variants

| Extension | Signature | Holds |
|---|---|---|
| `.gpc` | `PC98)GPCFILE` | one picture |
| `.gpa` | `PC98)GPAFILE` | the frames of an animation, each with its own size and place |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) (open source, Windows) | reads GPC |
| [lime-juice](https://github.com/FuzionCD/lime-juice) (open source) | turns GPC into PNG and GPA into GIF, and back |
| [gpc2bmp](https://github.com/HolografixFinn/gpc2bmp) (open source) | turns GPC into BMP |
| [wuimg](https://codeberg.org/kaleido/wuimg) (open source) | reads GPC; its author notes one game file that comes out wrong |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [lime-juice, `gpc-gpa.md`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/doc/gpc-gpa.md): a full description of both files, copied from the SuperSakura project
- [GARbro, `ImageGPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adv98/ImageGPC.cs): a reader for GPC
- [lime-juice, `gpa_decode.cpp`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/src/codec/gpa/gpa_decode.cpp): a reader for GPA

## Samples

- [dexvert samples: idesGPC](https://sembiance.com/fileFormatSamples/image/idesGPC/)

## Original software

- [Can Can Bunny IDES](https://archive.org/details/can-can-bunny-ides), 1992, disc and floppy disk
- [Gokuraku Mandara](https://archive.org/details/gokuraku-mandara-pc98), FairyTale, October 1993, floppy disks
- [Virtuacall](https://archive.org/details/virtuacall), FairyTale, February 1995, floppy disks

Games for the PC-98, for adults. Not checked that they have this format.

## Related formats

- [PC-98 CSR mouse cursors](adv98-csr.md): from the same games; they borrow the colours of a GPC

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | signature |
| 16 | 4 | GPC: step between rows, see below (0 and 1 = none). GPA: number of frames |
| 20 | 4 | place of the palette, 0 if there is none |
| 24 | 4 | place of the picture. In GPA, one such number for each frame |

The palette starts with the number of colours (16) and the size of one colour (2), 2 bytes each. In each colour, bits 0 to 3 are blue, 4 to 7 red and 8 to 11 green. Animations often have no palette and use that of the picture they belong to.

In a GPC, 16 bytes stand at the place of the picture, 2 for each number:

| Offset | Meaning |
|---|---|
| 0 | width |
| 2 | height |
| 4 | size of the packed data, in some files with these 16 bytes |
| 6 | 0 |
| 8 | 4, probably the bits of a pixel |
| 10, 12 | place on the screen, across and down |
| 14 | 0 |

In a GPA, each frame starts with five numbers of 2 bytes: step between rows, place across, place down, width, height. The places can be negative.

The packed pixels follow at once.

### Unpacking

1. A control byte is read from its top bit down. Each bit stands for 8 bytes. If it is 0, they are all zero.
2. If the bit is 1, a second control byte follows, again read from its top bit down. A 1 means the next byte of the file, a 0 means a zero byte.

The result is a list of rows. Each is one byte, then the four colour planes of the row one after the other. A plane takes (width + 7) / 8 bytes, rounded down.

Two steps then undo the changes that made the data easier to pack:

1. The first byte of the row is a distance. If it is not 0, go through the bytes after it in steps of that distance, starting from the first of them, then from the second, and so on until every byte was met once. Each byte is combined by exclusive or with the result before it. The first is combined with 0.
2. Each row except the first is combined by exclusive or with the finished row above it.

In a pixel, the first plane gives the lowest bit. The left pixel is the top bit of a byte.

### Order of the rows

The rows are not stored from top to bottom. With a step of 2, all even rows come first and then all odd ones. A step of n works the same way: rows 0, n, 2n and so on, then 1, n + 1 and so on.

## Open questions and notes

- The maker of the engine is not known.
- The colour that is clear isn't marked. SuperSakura's description says that it is usually colour 0.

## Sources

- Date: no source
- [lime-juice: `gpc-gpa.md`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/doc/gpc-gpa.md)
- [lime-juice: `gpa_decode.cpp`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/src/codec/gpa/gpa_decode.cpp)
- [gpc2bmp: `README.md`](https://github.com/HolografixFinn/gpc2bmp/blob/99767f01f0f2e8076eaab1fdd976c797cb925322/README.md) (games by FairyTale)
- [wuimg: `src/lib/pc98.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pc98.c) (not checked again: the site refuses automated readers)
- [GARbro: `ImageGPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adv98/ImageGPC.cs)
