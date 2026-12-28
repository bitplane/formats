---
id: fm-towns-mov2
name: "FM Towns MOV2 movie"
also_known_as: ["MOV2", "Ugoku Zansu movie", "Ugoku Zansu (動くざんす)"]
kinds: ["animation", "video"]
extensions: ["mov"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Hiroshi Toda"]
first_released: "<=1991"
date_basis: "sourced limit: the date of the author's manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fmTownsMovieVideo"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# FM Towns MOV2 movie

A film for the Fujitsu FM Towns, made with MOVREC and shown with MOVPLAY. Both are free programs by Hiroshi Toda (戸田 浩); the system was later called Ugoku Zansu (動くざんす). Each picture is a list of changes to the one before. Music is played from other files.

## How to recognise it

The letters `MOV2` at the start.

## Versions and variants

- [V02](../f/fm-towns-v02.md) (`VD02`) and [V00](../f/fm-towns-v00.md) (`VD00`) are later films of the same system with another layout

## What opens it

| Program | What it does |
|---|---|
| [dexvert](https://github.com/Sembiance/dexvert) | converts the pictures, without sound |
| MOVPLAY, MOVPLAY2 (Hiroshi Toda and others, FM Towns) | play the films with their sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`UGOKU.DOC`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FUGOKU.DOC), manual of Ugoku Zansu V2.1 L11c by Hiroshi Toda, in Japanese: its last part gives the format byte by byte
- [`MOVE.DOC`](https://archive.org/download/fm-towns-free-software-collection-4-disc-1/FM%20Towns%20Free%20Software%20Collection%204%20-%20Disc%201.iso/TODA%2FMOVE.DOC), the manual of the first version, October 1991, in Japanese, also with the format
- Source code by the author: [`MOVPLAY.C`](https://archive.org/download/fm-towns-free-software-collection-4-disc-1/FM%20Towns%20Free%20Software%20Collection%204%20-%20Disc%201.iso/TODA%2FSRC%2FMOVPLAY.C) and [`MOVREC.C`](https://archive.org/download/fm-towns-free-software-collection-4-disc-1/FM%20Towns%20Free%20Software%20Collection%204%20-%20Disc%201.iso/TODA%2FSRC%2FMOVREC.C)
- dexvert, [`fmTownsMovieVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/fmTownsMovieVideo/fmTownsMovieVideo.txt): description, with a reader beside it whose file says it was written by an AI program

## Samples

- [dexvert samples: fmTownsMovieVideo](https://sembiance.com/fileFormatSamples/video/fmTownsMovieVideo/), 8 files
- [`TEJINA.MOV`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/GRAPHICS%2FUGOKU%2FYASUKA%2FTEJINA.MOV) (23,960 bytes) and [`ANIME.MOV`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/GRAPHICS%2FUGOKU%2FMASAKI%2FANIME.MOV) (27,821 bytes), FM Towns Free Software Collection 6
- [`CUBE_C.MOV`](https://archive.org/download/fm-towns-free-software-collection-4-disc-1/FM%20Towns%20Free%20Software%20Collection%204%20-%20Disc%201.iso/TODA%2FCUBE_C.MOV) (208,341 bytes), made by the author, FM Towns Free Software Collection 4

## Original software

All are free programs on the FM Towns Free Software Collections:

- The first version, October 1991, with MOVPLAY, MOVREC and their source: folder `TODA` of [Collection 4, disc 1](https://archive.org/details/fm-towns-free-software-collection-4-disc-1)
- Ugoku Zansu V2.1 L11c, 1995: folder `T_OS/TOOL/UGOKU` of [Collection 11](https://archive.org/details/fm-towns-free-software-collection-11)
- MOVPLAY2: folder `T_OS/MOVPLAY2` of [Collection 6](https://archive.org/details/fm-towns-free-software-collection-6)

None of them was opened for this page.

## Related formats

- [MVB film (FM Towns)](../f/fm-towns-mvb.md): unpacked film of Fujitsu's LiveMovie
- [V02](../f/fm-towns-v02.md) and [V00](../f/fm-towns-v00.md): later films of the same author

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `MOV2` |
| 4 | 4 | bits of a pixel, 16 |
| 8 | 4 | size of the film without this head |
| 12 | 4 | number of pictures |
| 16 | 4 | width, 320 |
| 20 | 4 | height, 240 |
| 24 | 4 | bytes of a row, 640 |
| 28 | 4 | time to wait at each picture, in 1/60 second |
| 32 | 2 × 4 | part to show: left, top, right, bottom, the last two included. All 0: the whole picture |
| 40 | 8 | name of a file `.FMB` with sounds |
| 48 | 6 | sounds for the FM channels 0 to 5 |
| 54 | 2 | not used |
| 56 | 8 | name of a file `.PMB` with sounds |
| 64 | 8 | sounds for the PCM channels 64 to 71 |
| 72 | 8 × 8 | names of eight files `.SND`. If the first byte is 0, the last 4 bytes are the size of an empty store |
| 136 | 14 | place of the 14 channels between left and right, signed |
| 150 | 1 | bit 0: 0 wait, then show the picture. 1 show it, then wait |
| 151 | 105 | not used |
| 256 | | pictures |

**Head of a picture:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | number of the picture |
| 4 | 4 | size of the data after this head, can be 0 |
| 8 | 2 | early player: the picture is moved to the left by this |
| 10 | 2 | early player: moved up by this |
| 12 | 2 | more time to wait |
| 14 | 2 | loop. 1 to 0x7FFF: start, that many times. From 0x8000 on: end |
| 16 | 4 × 4 | four events of sound: on, channel, note, loudness |

The data is a number of blocks (2) and the blocks. A block has its kind (2), the size of its data (4) and the data.

**Pixels** have 2 bytes: blue in the lowest 5 bits, then red, then green. If the highest bit is 1, the pixel is transparent. A place is a number of bytes from the start of the picture, 640 for each row.

**A length** is a byte. If it is 255, the length is in the next 2 bytes instead. If those are 65535, it is in the next 4 bytes.

**A list of places:** number of groups (2). Each group has the upper half of the place (2), the number of runs (2), and for each run the lower half (2), a length, and in some kinds of blocks more data.

| Kind | Data |
| --- | --- |
| 0x0222 | list of places. After each length a pixel (2), which is written that many times |
| 0x1222 | number of pixels (2), then for each the pixel (2) and a list of places to write it to |
| 0x1422 | the same with two pixels (4), and the length counts pairs |
| 0x2222 | list of places. After each length that many pixels |
| 0x2422 | the same, and the length counts pairs of pixels |
| 0x3010 | number (2), then for each a place (4), x (2) and y (2): copy 16 × 16 pixels from x, y of the last picture |
| 0x3110 | 300 times x (2) and y (2): the same for all squares of the picture, 20 in a row |
| 0xF000 | number of a sound store (4), size (4), sound |

Everything that isn't written stays as it was. Copies always read the last picture as it was before this one was begun.

## Open questions and notes

- The layout above comes from dexvert's description. The head of the file and the kinds of blocks are also in the author's manual.
- The author wrote that the method was printed in the magazine Oh!FM, August 1991, page 38.
- Early players repeat a loop once more than later ones, and read the fields at 8 and 10. The file doesn't say which player it was made for.
- The player is said to wait less than given if it can't keep up.

## Sources

- Date: [`MOVE.DOC`](https://archive.org/download/fm-towns-free-software-collection-4-disc-1/FM%20Towns%20Free%20Software%20Collection%204%20-%20Disc%201.iso/TODA%2FMOVE.DOC), whose file is of 19 October 1991
- [`UGOKU.DOC`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FUGOKU.DOC), Ugoku Zansu V2.1 L11c
- [`fmTownsMovieVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/fmTownsMovieVideo/fmTownsMovieVideo.txt)
