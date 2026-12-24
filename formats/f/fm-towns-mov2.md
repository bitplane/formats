---
id: fm-towns-mov2
name: "FM Towns MOV2 movie"
also_known_as: ["MOV2", "Ugoku Zansu movie"]
kinds: ["animation", "video"]
extensions: ["mov"]
mime_types: []
platforms: ["FM Towns"]
developers: ["| unknown"]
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
needs: ["date", "samples", "original software", "official document", "developer"]
---

# FM Towns MOV2 movie

A film for the Fujitsu FM Towns, made with MOVREC and shown with MOVPLAY. Each picture is a list of changes to the one before. Music is played from other files.

## How to recognise it

The letters `MOV2` at the start.

## Versions and variants

- `VD00` and `VD02` are related files with another layout, not described here

## What opens it

| Program | What it does |
|---|---|
| [dexvert](https://github.com/Sembiance/dexvert) | converts the pictures, without sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- dexvert, [`fmTownsMovieVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/fmTownsMovieVideo/fmTownsMovieVideo.txt): description, with a reader beside it whose file says it was written by an AI program

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MVB film (FM Towns)](../f/fm-towns-mvb.md): another film of this computer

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

- This rests on one description. No search for a second one was made.
- Early players repeat a loop once more than later ones, and read the fields at 8 and 10. The file doesn't say which player it was made for.
- The player is said to wait less than given if it can't keep up.

## Sources

- Date: no source
- [`fmTownsMovieVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/fmTownsMovieVideo/fmTownsMovieVideo.txt)
