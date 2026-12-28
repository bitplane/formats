---
id: reaper-fmv
name: "Reaper video (Rollcage)"
also_known_as: ["Reaper FMV"]
kinds: ["animation"]
extensions: ["fmv"]
mime_types: []
platforms: ["Windows"]
developers: ["Attention to Detail", "Psygnosis"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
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

# Reaper video (Rollcage)

The films of the racing game Rollcage. The method is like that of JPEG: squares of 16 × 16 pixels with a cosine transform, plus squares with plain colours and copies from the last picture.

## How to recognise it

The file starts with the text `!Reaper!`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it, but its author says that the picture isn't rebuilt quite right |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/reaper.rs`: a reader

## Samples

The [CD of Rollcage](https://archive.org/details/rollcage-pc) has the films, by its file list, for example `DISK1/ROLLCAGE/MOVIES/ATD.FMV`.

## Original software

- [Rollcage Demo](https://archive.org/details/RollcageDemo) (Windows, 1999)
- [Rollcage](https://archive.org/details/rollcage-pc) (Windows, 1999)

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `!Reaper!` |
| 8 | 4 | size of the head h |
| 12 | 2 | width, a multiple of 16 |
| 14 | 2 | height, a multiple of 16 |
| 16 | 2 | number of frames |
| 18 | 2 | packing of the sound, 1 |
| 20 | 2 | samples in a second |
| 22 | 2 | bits of a sample, 16 |
| 24 | 2 | channels |
| 26 | 2 | probably 2 |
| 28 | h − 28 | quality of each frame, packed |

*Quality:* a byte for each frame. Whenever a byte is the same as the one before it, a count follows, and the value is repeated so many times more. After that the comparison goes on with this value.

Then come parts: kind (4 bytes), size with these 8 bytes (4), data. The tool shows 25 frames in a second.

| Kind | Data |
|---|---|
| 0x0B85120F | frame |
| 0x90FC0302 | sound, IMA ADPCM. The upper half of a byte comes first; with two channels it is the left one |
| 0xD6DB0106 | unknown |

**Frame.** For each square of 16 × 16 pixels, from left to right and from top to bottom, a byte is read and combined with 0xB6 by exclusive or:

| Result | Meaning |
|---|---|
| 1 | a byte follows: the upper half is x, the lower half y, both from −8 to 7. The square is copied from the last picture, x pixels further **left** and y **up** |
| 2, 4, 5, 7–11 | the reader does nothing. The square stays as it is in the buffer, which holds the picture two frames before |
| 3 | brightness, colour u, colour v (1 byte each) for the whole square |
| 6 | four values for brightness, top left, top right, bottom left, bottom right, then u and v |
| 12 | the same as 6, but one unused byte stands after each value |
| others | this many bytes with a transformed square follow |

All values have a sign.

**Transformed square.** Six blocks of 8 × 8 values follow as bits, the lowest of a byte first: brightness top left, top right, bottom left, bottom right, then u and v, which are drawn twice as wide and high. Each block starts with the first value (8 bits with a sign). The other 63 are found with codes of 3 bits, going through the places below:

| Code | Meaning |
|---|---|
| 0 | a zero |
| 4 | two zeros |
| 1, 5 bits n | 2 n zeros |
| 5, 5 bits n | 2 n + 1 zeros |
| 2 | 1 |
| 6 | −1 |
| 3, 5 bits n with a sign | 2 n |
| 7, 5 bits n with a sign | 2 n + 1. But if the 5 bits are all 1, the value follows them with 8 bits and a sign |

The places are those of JPEG's zigzag, but with rows and columns changed: 8, 1, 2, 9, 16, 24, 17, 10, 3 …, where the place is row × 8 + column.

*Factors.* Each value is multiplied by a factor. For the quality q, from −128 to 127, with whole numbers and dropping the rest:

- s = 100 − q, a = s × 22 / 100 + 8, b = s × 50 / 100 + 10 − a
- factor(row, column) = T × ((row + column) × b / 14 + a), where T = t[row] × t[column] / 8192, rounded, and t = 8192, 5906, 6270, 6967, 8192, 10426, 15137, 29692

*Transform* of eight values x0 to x7. It is done for each row, then rows and columns change places, then it is done for each row again:

- a = x1 + x7, b = x1 − x7, c = x5 + x3, d = x5 − x3
- e = (b + d) × 0.38268343, f = (a − c) × 0.70710678, g = 1.306563 b − e, h = 0.5411961 d + e
- i = (x2 − x6) × 0.70710678, k = x2 + x6 + i
- m = x0 + x4, n = x0 − x4
- results 0 to 7: m + k + a + c + g, n + i + f + g, n − i + f, m − k + h, m − k − h, n − i − f, n + i − f − g, m + k − a − c − g

*Colours.* From each result, and from the plain values multiplied by factor(0, 0), the bits 17 to 23 are taken as a number z. With w = 2 z + 1, less 256 if it is above 127:

- red = 128 + w(y) + 1.402 w(v)
- green = 128 + w(y) − 0.344 w(u) − 0.714 w(v)
- blue = 128 + w(y) + 1.772 w(u)

## Open questions and notes

- The reader shifts two of the four colour factors, 1.772 and −0.714, by 32 bits instead of 16, so they have almost no effect. This looks like a slip. The page gives the factors as they were probably meant.
- In the reader the results for the colours aren't cut to 0 to 255.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Rollcage_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
