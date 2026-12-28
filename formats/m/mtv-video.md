---
id: mtv-video
name: "MTV Video"
also_known_as: ["AMV for MTV players"]
kinds: ["video"]
extensions: ["mtv", "amv"]
mime_types: []
platforms: ["media players"]
developers: []
first_released: "<=2007"
date_basis: "sourced limit: the files on the driver disc below, July 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation", "developer"]
---

# MTV Video

A film file for small music players with a screen. The pictures aren't packed. The sound is MP3.

## How to recognise it

The letters `AMV` at the start and `MP3` at 43.

## Versions and variants

- [AMV](../a/actions-amv.md) is another format with the ending `.amv`

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mtv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mtv.c): reader

## Samples

None recorded yet.

## Original software

- [MaxJam Audio Photo Video Player, driver disc](https://archive.org/details/maxjam-audio-photo-video-player-driver-disk), by its page with "MTV Video Converter" for Windows and a manual

It was not opened for this page.

## Related formats

- [AMV](../a/actions-amv.md)

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 3 | `AMV` |
| 3 | 4 | size of the file, not always right |
| 7 | 4 | number of pieces of 512 bytes |
| 11 | 32 | unknown |
| 43 | 3 | `MP3` |
| 46 | 2 | data rate r of the sound |
| 48 | 3 | order of the colours |
| 51 | 1 | bits of a pixel, 16 |
| 52 | 2 | width, can be 0 |
| 54 | 2 | height, can be 0 |
| 56 | 2 | size of a picture in bytes |
| 58 | 4 | unknown |
| 62 | 2 | pieces of sound at each picture, a |
| 64 | 448 | unknown |
| 512 | | film |

If width or height is 0, it is the size of a picture / 2 / the other one.

The film repeats: a pieces of sound and then a picture. A piece of sound has 12 bytes without known use and 500 bytes of MP3 at 44,100 samples in a second. There are r / 4 / a pictures in a second.

A picture has 2 bytes for each pixel, high byte first: red 5 bits, green 6, blue 5. The rows go from the bottom to the top.

## Open questions and notes

- This rests on one reader. PNGCrushCS has a second one, which wasn't compared.
- FFmpeg reads all files with 5, 6 and 5 bits and ignores the field at 48.

## Sources

- Date: [the file list of the disc](https://archive.org/details/maxjam-audio-photo-video-player-driver-disk)
- [`mtv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mtv.c)
