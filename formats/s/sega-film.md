---
id: sega-film
name: "Sega FILM (CPK)"
also_known_as: ["CPK", "Sega FILM", "Sega Saturn film"]
kinds: ["video"]
extensions: ["cpk", "cak", "film"]
mime_types: []
platforms: ["Sega Saturn"]
developers: ["Sega"]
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
needs: ["date", "samples", "documentation"]
---

# Sega FILM (CPK)

A film file for the Sega Saturn. It holds pictures packed with [Cinepak](../c/cinepak.md) or plain ones, sound, and a table with the place and time of each frame.

## How to recognise it

`FILM` at the start and `FDSC` at offset 16.

## Versions and variants

- Version 0: a shorter head without a description of the sound. FFmpeg names files with the ending `.film` of a Lemmings game
- Other versions: as on the Saturn

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`segafilm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/segafilm.c): reader

## Samples

None recorded yet.

## Original software

- [Sega Saturn Development Tool Kit](https://archive.org/details/segasaturn-toolkit) (Sega, September 1997): Sega's kit for developers in Japan, with the Cinepak library 1.21

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `FILM` |
| 4 | 4 | size of everything before the data, that is the place where the data starts |
| 8 | 4 | version. FFmpeg only asks whether it is 0 |
| 12 | 4 | unknown |

**FDSC**, at offset 16. It has 20 bytes in version 0, else 32.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `FDSC` |
| 4 | 4 | size, not used by the reader |
| 8 | 4 | `cvid`: [Cinepak](../c/cinepak.md), `raw ` (with a space): plain pixels, anything else: no picture |
| 12 | 4 | height |
| 16 | 4 | width |
| 20 | 1 | not in version 0 from here on: bits for a pixel, 24 with plain pixels |
| 21 | 1 | channels of the sound, 0: no sound |
| 22 | 1 | bits of a sample, 8 or 16 |
| 23 | 1 | 2: sound packed with ADX |
| 24 | 2 | samples in a second |
| 26 | 6 | unknown |

In version 0 the sound is taken as 8 bits, one channel, 22,050 samples in a second. Sound with 8 bits is signed. With 16 bits it has the high byte first. With two channels a part holds all samples of the first one, then all of the second one.

**STAB**, right after `FDSC`:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `STAB` |
| 4 | 4 | size, not used by the reader |
| 8 | 4 | units of time in a second |
| 12 | 4 | number of entries |

Then the entries, 16 bytes each:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | place, counted from the start of the data |
| 4 | 4 | size |
| 8 | 4 | 0xFFFFFFFF: sound. Else a picture: the low 31 bits are its time, the highest bit is 1 if it needs the picture before |
| 12 | 4 | not used by the reader |

A picture packed with Cinepak has 2 or 6 more bytes than usual, see [Cinepak](../c/cinepak.md). Plain pixels have 3 bytes, red, green and blue, and rows go from top to bottom without filling bytes.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [`segafilm.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/segafilm.c)
