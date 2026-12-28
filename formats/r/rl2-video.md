---
id: rl2-video
name: "RL2 film (Voyeur)"
also_known_as: ["RLV2", "RLV3"]
kinds: ["video"]
extensions: ["rl2"]
mime_types: []
platforms: ["DOS"]
developers: ["Philips POV Entertainment"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game for DOS"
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

# RL2 film (Voyeur)

The films of the game Voyeur, 320 × 200 pixels in 256 colours, with 8-bit sound. A film can hold one background picture. The pictures of the film then store only what stands in front of it.

## How to recognise it

`FORM` at offset 0, and `RLV2` or `RLV3` at offset 8. It isn't an IFF file, although it begins with the same letters.

## Versions and variants

FFmpeg reads a background only in `RLV3`. ScummVM reads it in both, if its size isn't 0.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films |
| [ScummVM](https://www.scummvm.org/) | plays them in the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`rl2.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/rl2.c) and [`rl2.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rl2.c): reader of the file and of the pictures
- ScummVM, [`animation.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/voyeur/animation.cpp): another reader

## Samples

- [Voyeur, demo](https://archive.org/details/VOYDEMO): `VOYDEMO.zip` has films such as `A1100100.RL2`, `A2050100.RL2` and `Z1110510.RL2`
- [Voyeur, CD](https://archive.org/details/voyeur_202010): `Voyeur.iso`, folder `VOYEUR`

## Original software

- [Voyeur, demo](https://archive.org/details/VOYDEMO) (Interplay, 1994, DOS), and [another copy of the demo](https://archive.org/details/Voyeur_demo)
- [Voyeur, CD](https://archive.org/details/voyeur_202010) (1994, DOS)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the sources of FFmpeg and ScummVM. Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FORM` |
| 4 | 4 | size of the background, 0 if there is none |
| 8 | 4 | `RLV2` or `RLV3` |
| 12 | 4 | size of the data |
| 16 | 4 | number of pictures |
| 20 | 2 | method, not used by the readers |
| 22 | 2 | 0 if there is no sound |
| 24 | 2 | sound samples in a second |
| 26 | 2 | number of channels |
| 28 | 2 | sound samples for each picture |
| 30 | 2 | place in the field where each picture starts: row × 320 + column |
| 32 | 4 | number of colours used |
| 36 | 768 | 256 colours: red, green and blue |
| 804 | see offset 4 | the background |

After that come three lists with a number of 4 bytes for each picture:

1. size of the picture together with its sound
2. place in the file
3. size of the sound. Only the lower 2 bytes count

At its place each picture has first the sound (8 bits, unsigned), then the pixels.

The number at 24 divided by that at 28 gives the pictures in a second. Without sound it is 11,025 ÷ 1103, about 10.

### Pictures

The picture starts at the place from offset 30 and runs on over the ends of the rows. The background starts at 0. Both have codes:

| Code | Meaning |
|---|---|
| 0–127 | one pixel with this value |
| 128–255 | the next byte is a count. The value (code − 128) is written that many times. A count of 0 ends the picture |

Without a background the value is the colour.

With a background, a value of 0 means that the pixel is taken from the background. All other values get 128 added. So the front has the colours 129 to 255. Everything before the start place and after the end of the picture is taken from the background as well.

The background itself is packed as a picture without background.

## Open questions and notes

- ScummVM ends a picture only with the bytes 128 and 0. FFmpeg ends it with any count of 0.
- ScummVM writes a picture without background from the first pixel on and uses the start place only to work out the size. This looks like a slip.
- ScummVM fills the rest of a picture without background with 0. FFmpeg doesn't fill it.

## Sources

- Date: <https://en.wikipedia.org/wiki/Voyeur_(video_game)>
- [`rl2.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/rl2.c)
- [`rl2.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/rl2.c)
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/voyeur/animation.cpp)
- <https://en.wikipedia.org/wiki/Voyeur_(video_game)>: maker of the game
