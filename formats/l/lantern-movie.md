---
id: lantern-movie
name: "Lantern Movie"
also_known_as: ["WABM", "Lantern MOV"]
kinds: ["animation"]
extensions: ["mov"]
mime_types: []
platforms: ["Windows"]
developers: ["Lantern Corporation"]
first_released: "<=1992"
date_basis: "sourced limit: the dates of the program and its films on a disc"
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

# Lantern Movie

Animations of Movie, a shareware program by Lantern Corporation that takes pictures of the screen under Windows and shows them as a film. There are two forms that share little more than the name `WABM`: version 2 looks like IFF and has 16 colours in planes, version 3 is a RIFF file with bitmaps of Windows.

## How to recognise it

The letters `WABM` stand at offset 8. The file starts with `FORM` (version 2) or `RIFF` (version 3).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts the pictures of both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/lantern.rs`: a reader

## Samples

- [Microforum Disc 2](https://archive.org/details/Microforum_Disc_2_The_Worlds_Largest_Collection_of_Windows_Software_1995), in the folder `WIN/PRO68`: `BALLOON.MOV` (87,774 bytes), `BOUNCE.MOV` (28,562 bytes) and `VOYAGER.MOV` (63,319 bytes), April 1992. They were not opened, so which version they are is not known

## Original software

- Movie, Lantern Corporation, May 1992, Windows, on the [Microforum Disc 2](https://archive.org/details/Microforum_Disc_2_The_Worlds_Largest_Collection_of_Windows_Software_1995) (1995), in the folder `WIN/PRO68`: `MOVIE.EXE` (31,376 bytes), `MOVIE.HLP` and `README.TXT`

## Related formats

None known.

## Technical specification

All numbers have the low byte first, also in the file that starts with `FORM`.

### Version 2

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FORM` |
| 4 | 4 | size |
| 8 | 4 | `WABM` |
| 12 | 4 | number of frames |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 2 | bytes of a row in one plane |
| 22 | 6 | unknown |
| 28 | 4 | offset x of the second frame's data |
| 32 | | data of the first frame |

The data of each frame end 4 bytes before x. There stands the offset for the next frame, and so on. An offset of 0 is the end of the film.

**Packing.** The picture changes the last one. A byte n is read:

| n | Meaning |
|---|---|
| 0x00–0x7F | n + 1 plain bytes follow |
| 0x80 | a number of 2 bytes follows. So many bytes stay as they were. 0 is the end |
| 0x81–0xFF | the next byte is written 257 − n times |

**Picture.** There are four planes, that for the lowest bit first; the highest bit is the left pixel and the top row comes first. If the width is below 512, each row has its four planes one after another. Otherwise the whole planes follow one another.

The colours are fixed: black, dark red, dark green, dark yellow, dark blue, dark magenta, (0, 85, 170), light grey, dark grey, light red, light green, yellow, light blue, magenta, cyan, white. Dark colours use 170, light ones 85 and 255.

### Version 3

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `RIFF` |
| 4 | 4 | size |
| 8 | 4 | `WABM` |
| 12 | 4 | `head` |
| 16 | 4 | size h of the head, at least 32 |
| 20 | 2 | version, up to 3 |
| 22 | 4 | number of frames |
| 26 | 14 | unknown |
| 40 | 2 | width |
| 42 | 2 | height |
| 44 | 2 | unknown |
| 46 | 2 | planes and bits (1 byte each): 4 and 1 or 1 and 4 for 16 colours, 1 and 8 for 256 |
| 48 | h − 28 | unknown |

From 20 + h on follow the frames: `fram`, size (4 bytes), a time (4 bytes), flags (4 bytes) and packed data.

**Packing.** The data are joined to the last picture by exclusive or; at first everything is 0. A number n of 2 bytes is read:

| n | Meaning |
|---|---|
| 0 | a number of 2 bytes follows. So many pairs of bytes stay as they were |
| 0x0001–0x7FFF | one pair of bytes follows and is used n times |
| 0x8000–0xFFFF | 65,536 − n pairs of bytes follow |

**Picture.** What is unpacked has 40 bytes, probably the head of a Windows bitmap, the palette (blue, green, red, 0 for each of the 16 or 256 colours), 8 unknown bytes and the pixels. The bottom row comes first, and each row is filled up to a multiple of 4 bytes. With 16 colours the high half of a byte is the left pixel.

## Open questions and notes

- The colour (0, 85, 170) of version 2 breaks the row; (0, 170, 170) would fit. This may be a slip in the tool.
- The tool shows 5 frames in a second and doesn't use the time in the frames of version 3.
- This rests on one reader. No search for a second one was made.

## Sources

- Date, maker and platform: `README.TXT` and the list of files on the [Microforum Disc 2](https://archive.org/details/Microforum_Disc_2_The_Worlds_Largest_Collection_of_Windows_Software_1995)
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
