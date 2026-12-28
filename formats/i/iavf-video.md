---
id: iavf-video
name: "IAVF video"
also_known_as: ["IAVF"]
kinds: ["document, catalogue or container", "video"]
extensions: ["avi", "tsh"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Take-Two Interactive"]
first_released: "<=1997"
date_basis: "sourced limit: the dates of the `.tsh` files on a demo disc of Black Dahlia"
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

# IAVF video

A container for films with parts that react to the mouse, by Take-Two Interactive. It holds Smacker or FLIC films, sound, and orders for the player. The files are named `.avi` but aren't AVI files.

## How to recognise it

The first bytes are the text `IAVF2.00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | takes the Smacker films and the sound out of it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=IAVF)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/archives/iavf.rs`: a reader

## Samples

- Files with the ending `.tsh` in the demos of Black Dahlia: `RESOURCE/CIN100A2.TSH` and seven more in [demo #2](https://archive.org/details/Black_Dahlia_demo2), `SCENE/BDINTRO.TSH` (58,185,821 bytes) and 15 more in [demo #3](https://archive.org/details/Black_Dahlia_demo_big). Only the ending was seen; the files were not opened

## Original software

- [demo #1 of Black Dahlia](https://archive.org/details/Black_Dahlia_promo), 1997
- [demo #2](https://archive.org/details/Black_Dahlia_demo2), 1997
- [demo #3](https://archive.org/details/Black_Dahlia_demo_big), 1998, for DOS and Windows
- [Black Dahlia 1.00](https://archive.org/details/black-dahlia-us-1998-win-1.00), the game by Take-Two Interactive, 1998, eight discs

None of them was opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): one of the two kinds of film in it

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `IAVF2.00` |
| 8 | 8 | probably 0 |
| 16 | 4 | number of frames |
| 20 | 8 | probably 0 |
| 28 | 2 | samples in a second |
| 30 | 1 | channels |
| 31 | 1 | bits of a sample |
| 32 | 4 | bytes of sound in a second |
| 36 | 4 | bytes of sound for one moment, all channels together |
| 40 | 1 | unknown |
| 41 | 4 | a place or size |
| 45 | 2 | frames in a second |
| 47 | 2 | width |
| 49 | 2 | height |
| 51 | 16 | four sizes |
| 67 | 78 | 0 |

At 145 (0x91) the orders start. Each has a number (2 bytes), three values of 4 bytes, called a, b and c here, and sometimes data.

| Order | Meaning |
|---|---|
| 0x66 | sound. a is a counter, b the expected size and c the size of the data |
| 0x67 | a pause |
| 0x68 | clear the picture |
| 0x69 | 20 bytes about an area for the mouse and the 128 bytes of a FLIC header |
| 0x6A | 20 bytes about an area for the mouse and the start of a Smacker film, see below. b is the number of the film |
| 0x6B | probably a FLIC frame |
| 0x6C | a Smacker frame, a is its size |
| 0x70 | end, not always there |
| 0x75 | something about the sound |
| 0x76, 0x77 | unknown |
| 0x78 | the start of a Smacker film that is wanted later. a is the number of the film, b the size |
| 0x79 | end |
| 0x7D | go to film b. A size (4 bytes) and that many bytes and 20 more follow |

**Smacker films.** The start of a film is the start of a Smacker file, but the table with the sizes of the frames, which should stand at 0x68, is left out. For 0x6A a is the size of this start, without the 20 bytes. To get a normal file, the table is put in with 4 bytes for each frame, and the size of each 0x6C block of the film goes into it. If there is no Smacker header after the 20 bytes of 0x6A, the order only makes film b the current one, and no data follow.

## Open questions and notes

- The description has the kinds 0x69 to 0x6C, 0x70 and 0x75 to 0x78. The kinds 0x79 and 0x7D are from the reader, which stops at 0x69, 0x6B and 0x76.
- The reader takes only 2 bytes of the number at 36.
- Both are by the same person, so this rests on one view of the format. The names of the games aren't given.

## Sources

- Date, as a limit: [file list of the demo](https://archive.org/details/Black_Dahlia_demo2)
- [description](https://wiki.multimedia.cx/index.php?title=IAVF)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
