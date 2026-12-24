---
id: origin-flic-codec
name: "Origin flic codec (JYV1, RRV1, RRV2)"
also_known_as: ["JYV1", "JYA1", "RRV1", "RRV2"]
kinds: ["video"]
extensions: ["avi"]
mime_types: []
platforms: ["DOS"]
developers: ["Origin Systems"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Origin flic codec (JYV1, RRV1, RRV2)

Video coding in the films of Crusader: No Remorse (1995) and Crusader: No Regret (1996) by Origin Systems. The films are AVI files with 256 colours and plain sound. A frame is cut into slices, and each slice holds only the pixels that changed since the frame before.

## How to recognise it

An AVI file whose video stream has the code `JYV1`, `JYA1`, `RRV1` or `RRV2`.

## Versions and variants

| Code | Slices in a frame |
|---|---|
| `JYV1`, `JYA1`, `RRV1` | 5 |
| `RRV2` | 15 |

In films with an `RRV` code some frames store each pixel once for two places on the screen.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the films in the games |
| [no-more-regret](https://github.com/sparkstar/no-more-regret) | open rebuild of the second game, with its film player |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MultimediaWiki: Origin Flic Codec](https://wiki.multimedia.cx/index.php/Origin_Flic_Codec): the slices and the table of codes
- ScummVM: [`jyv1.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/image/codecs/jyv1.cpp)
- no-more-regret: [`rrv.cpp`](https://github.com/sparkstar/no-more-regret/blob/892816ec749079399d4b94f76f22c317cb1f86e8/port/common/src/movie/rrv.cpp), [`bitfield.cpp`](https://github.com/sparkstar/no-more-regret/blob/892816ec749079399d4b94f76f22c317cb1f86e8/port/common/src/movie/bitfield.cpp) and [`avifile.cpp`](https://github.com/sparkstar/no-more-regret/blob/892816ec749079399d4b94f76f22c317cb1f86e8/port/common/src/movie/avifile.cpp), written after the game's own program
- [jyv1analyzer](https://github.com/mduggan/jyv1analyzer), the program used to work out the format

## Samples

None recorded yet.

## Original software

Crusader: No Remorse and Crusader: No Regret, for MS-DOS.

## Related formats

None known.

## Technical specification

All numbers are little-endian. The palette is in the AVI stream header: blue, green, red and an unused byte for each colour.

### Frame

A table of 32-bit places, one for each slice, counted from the start of the frame. A slice covers height / slices rows. Each slice has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the codes, n; 0 if nothing changed |
| 4 | n | codes |
| 4 + n | | pixels, one byte each |

### Codes

The codes are a stream of bits, highest bit of each byte first. They give the lengths of runs that in turn skip pixels and draw pixels, starting with a skip. Runs go on from the end of one row to the start of the next. A code is 4 bits, followed by more bits that are added to the length:

| Code | Length starts at | More bits |
|---|---|---|
| 0 | 0 | none |
| 1 | 128 | 7 |
| 2 | 8 | 3 |
| 3 | 0 | not used |
| 4 | 2 | 1 |
| 5 | 0 | 16 |
| 6 | 32 | 5 |
| 7 | 0 | not used |
| 8 | 1 | none |
| 9 | 256 | 8 |
| 10 | 16 | 4 |
| 11 | 0 | not used |
| 12 | 4 | 2 |
| 13 | 0 | 24 |
| 14 | 64 | 6 |
| 15 | 0 | not used |

### Doubled pixels

Some frames of the `RRV` kinds store pairs: each pixel is drawn twice across, and the runs count pairs.

## Open questions and notes

- The readers tell doubled frames in different ways. no-more-regret goes by the name of the AVI chunk: `00db` is doubled. ScummVM adds up the runs of the first slice and takes the frame as doubled if they cover half of it. MultimediaWiki says it is the key frames.
- no-more-regret uses the "important colours" number of the AVI header: that many colours sit in the middle of the palette, with greys on both sides.
- MultimediaWiki reports, as a rumour, that the codes are the initials of two of the game's programmers.

## Sources

- <https://en.wikipedia.org/wiki/Crusader:_No_Remorse>
- <https://en.wikipedia.org/wiki/Crusader:_No_Regret>
- [MultimediaWiki: Origin Flic Codec](https://wiki.multimedia.cx/index.php/Origin_Flic_Codec)
- [`jyv1.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/image/codecs/jyv1.cpp)
- [`rrv.cpp`](https://github.com/sparkstar/no-more-regret/blob/892816ec749079399d4b94f76f22c317cb1f86e8/port/common/src/movie/rrv.cpp)
- [`bitfield.cpp`](https://github.com/sparkstar/no-more-regret/blob/892816ec749079399d4b94f76f22c317cb1f86e8/port/common/src/movie/bitfield.cpp)
- [`avifile.cpp`](https://github.com/sparkstar/no-more-regret/blob/892816ec749079399d4b94f76f22c317cb1f86e8/port/common/src/movie/avifile.cpp)
- [jyv1analyzer](https://github.com/mduggan/jyv1analyzer)
