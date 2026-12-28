---
id: pgs-subtitle-sup
name: "Blu-ray subtitles (PGS, SUP)"
also_known_as: ["Presentation Graphic Stream", "HDMV PGS"]
kinds: ["raster", "animation", "video"]
extensions: ["sup"]
mime_types: ["application/x-pgs"]
platforms: ["any"]
developers: ["Blu-ray Disc Association"]
first_released: "<=2009"
date_basis: "sourced limit: the patent application that describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["specification", "samples"]
---

# Blu-ray subtitles (PGS, SUP)

The subtitles of Blu-ray films. They are pictures with few colours, not text, and the player lays them over the film. A `.sup` file holds the subtitles alone, as programs take them out of a film.

## How to recognise it

The file starts with `PG`. Every part of it starts with the same two letters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/doxygen/7.1/supdec_8c_source.html) | open source, reads `.sup` files |

## Documentation

- [Presentation Graphic Stream](https://blog.thescorpius.com/index.php/2017/07/15/presentation-graphic-stream-sup-files-bluray-subtitle-format/) (2017): the whole format in tables. The author worked from two patents, US 2009/0185789 A1 and US 7912305 B1
- [`supdec.c`](https://ffmpeg.org/doxygen/7.1/supdec_8c_source.html), FFmpeg's reader for the file

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DVB subtitles](../d/dvb-subtitle.md): picture subtitles of digital television

## Technical specification

From the article of 2017. The file is a row of segments. Numbers are big-endian. Each segment starts with 13 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `PG` |
| 2 | 4 | time to show it, 90,000 to the second |
| 6 | 4 | time to decode it, in practice 0 |
| 10 | 1 | kind of segment |
| 11 | 2 | size of the data that follows |

| Kind | Name | Content |
|---|---|---|
| 14 | PDS | palette: number and version, then 5 bytes for each colour: number, Y, Cr, Cb, alpha |
| 15 | ODS | one picture |
| 16 | PCS | size of the film, and which pictures go where |
| 17 | WDS | windows, the areas of the screen that may be used |
| 80 | END | nothing; the set is complete |

The kinds are hexadecimal. What the viewer sees at one time is a set: PCS, WDS, PDS, ODS and END, in this order. A PCS without pictures clears the screen.

An ODS segment has the number of the picture (2 bytes), its version (1), a flag for the first (80) and last part (40) of a long picture (1), the length of the data (3), width (2) and height (2). The length counts the 4 bytes of width and height too.

The pixels are packed line by line:

| Bytes, as bits | Meaning |
|---|---|
| CCCCCCCC | one pixel of colour C |
| 00000000 00LLLLLL | L pixels of colour 0 |
| 00000000 01LLLLLL LLLLLLLL | the same, with a long L |
| 00000000 10LLLLLL CCCCCCCC | L pixels of colour C |
| 00000000 11LLLLLL LLLLLLLL CCCCCCCC | the same, with a long L |
| 00000000 00000000 | end of the line |

## Open questions and notes

None recorded yet.

## Sources

- [Presentation Graphic Stream](https://blog.thescorpius.com/index.php/2017/07/15/presentation-graphic-stream-sup-files-bluray-subtitle-format/)
- [`supdec.c`](https://ffmpeg.org/doxygen/7.1/supdec_8c_source.html)
- Developer: [Wikipedia: Blu-ray](https://en.wikipedia.org/wiki/Blu-ray), which has these subtitles as a part of the disc format
