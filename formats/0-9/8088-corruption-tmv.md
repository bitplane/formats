---
id: 8088-corruption-tmv
name: "8088 Corruption film (TMV)"
also_known_as: ["8088flex TMV", "Text Mode Video"]
kinds: ["video", "text or character art"]
extensions: ["tmv"]
mime_types: []
platforms: ["DOS"]
developers: []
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
needs: ["date", "developer", "samples", "original software"]
---

# 8088 Corruption film (TMV)

A film made of text. Each picture is a screen of a PC with a CGA card in text mode, with a letter and two colours for each place, so that even the first IBM PC could show it in full speed with sound.

## How to recognise it

The file begins with `TMAV`. FFmpeg also wants at least 5000 sound samples in a second and method 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`tmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/tmv.c): reader of the file
- FFmpeg, [`tmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/tmv.c): how a picture is drawn

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of FFmpeg. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TMAV` |
| 4 | 2 | sound samples in a second |
| 6 | 2 | size of the sound for each picture |
| 8 | 1 | packing, always 0 |
| 9 | 1 | letters in a row, usually 40 |
| 10 | 1 | rows, usually 25 |
| 11 | 1 | flags: 1 fill up to 512 bytes, 2 stereo |

From offset 12 on, each frame has:

1. the picture: 2 bytes for each place, row by row. The first is the letter in the character set of the CGA card (8 × 8 pixels), the second has the colour of the letter in the lower 4 bits and that of the ground in the upper 4
2. the sound: 8 bits, unsigned
3. with flag 1, as many bytes as it takes to bring the frame to a multiple of 512

The ground can have all 16 colours of the card, so the top bit doesn't mean blinking. Pictures in a second = samples in a second × channels ÷ size of the sound.

## Open questions and notes

This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- FFmpeg, [`tmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/tmv.c): the name of the format
- [`tmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/tmv.c)
