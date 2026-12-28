---
id: data-east-sega-cd-film
name: "Sega CD film of Data East games"
also_known_as: ["Road Avenger film", "Cobra Command film", "Revenge of the Ninja film"]
kinds: ["animation"]
extensions: ["bin"]
mime_types: []
platforms: ["Sega CD"]
developers: ["Data East"]
first_released: "<=1992"
date_basis: "sourced limit: the year of Road Avenger and Cobra Command on the Sega CD"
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

# Sega CD film of Data East games

Films of three laserdisc games by Data East in their versions for the Sega CD: Cobra Command and Road Avenger (1992) and Revenge of the Ninja (1994). A frame is a set of 8 × 8 tiles with 16 colours. In Road Avenger the tiles are packed with a packing called sarc20.

## How to recognise it

There is no signature. In each sound block of 2048 bytes the end is filled with zeros. In Road Avenger the word `sarc20` stands 64 bytes after the start of each picture block.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/avenger.rs` (Road Avenger) and `src/input/decoders/rawtile.rs` (the other two)

## Samples

None recorded yet.

## Original software

- [Road Avenger](https://archive.org/details/roadavenger_segacd), Wolf Team, December 1992, for the Sega CD
- [Cobra Command](https://archive.org/details/cobracommand_segacd), August 1992, for the Sega CD
- [Revenge of the Ninja](https://archive.org/details/revenge-of-the-ninja-pal), for the Sega CD. Changed copy: converted for European consoles; no unchanged copy was found

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the high byte first. The file has no header. It repeats three blocks up to the end: 2048 bytes of sound for the left side, 2048 bytes for the right side, and one picture.

| | Cobra Command | Revenge of the Ninja | Road Avenger |
|---|---|---|---|
| Picture | 192 × 160 | 192 × 160 | 320 × 224 |
| Size of a picture block | 0x5000 | 0x4000 | 0x4000 or 0x5000 |
| Samples in a sound block | 2000 | 1600 | 1600 or 2000 |

With 1600 samples there are 16000 samples and 10 frames in a second, with 2000 samples 12000 samples and 6 frames. For Road Avenger the reader looks at the first sound block: if the 8 bytes after the first 1600 are 0, the block is a short one.

**Samples:** if the highest bit is set, the other 7 bits are a positive value, otherwise a negative one.

**Picture block:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 32 | palette: 16 colours of 2 bytes. The lowest 4 bits are red, the next green, the next blue |
| 0x20 | 32 | not used |
| 0x40 | rest | tiles. In Revenge of the Ninja they begin 8 bytes later |

A tile has 32 bytes: 8 rows of 4 bytes, two pixels in a byte, the left one in the upper half. The tiles go from left to right and from top to bottom, 24 in a row and 20 rows.

**Packed tiles of Road Avenger**, offsets counted from 0x40:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 6 | `sarc20` |
| 0x06 | 2 | 8, the size of the next part |
| 0x08 | 1 | first column of the picture part, in tiles |
| 0x09 | 1 | first row, in tiles |
| 0x0A | 1 | width in tiles |
| 0x0B | 1 | height in tiles |
| 0x0C | 4 | not used by the reader |
| 0x10 | 2 | number of steps |
| 0x12 | | packed data |

The screen has 40 × 28 tiles. Outside the picture part it shows colour 0.

**sarc20** works with words of 2 bytes and a window of 2048 words. A word of flags is read whenever 16 steps are done; its highest bit comes first. Flag 0 means that a plain word follows. Flag 1 means one more word w:

- highest bit of w set: copy (w and 15) + 2 words from the place (w / 16) and 2047 in the window. This is a place counted from the start of the window, not a distance
- highest bit 0: the lower byte of w is a value and the upper byte + 1 a number of words. All of them have the value in both bytes

All words that come out are written into the window too, from place 0 on.

For each frame the window is filled again:

1. 304 words 0
2. for each byte value v from 0 to 255: two words with v in both bytes, then two words with v in both bytes and all digits swapped (0x12 gives 0x1212, 0x1212, 0x2121, 0x2121)
3. 16 times each of these words: 0101, 1010, 1111, 1212, 2121, 2222, 2323, 3232, 3333, 3434, 4343, 4444, 4545, 5454, 5555, 5656, 6565, 6666, 6767, 7676, 7777, 7878, 8787, 8888, 8989, 9898, 9999, 9A9A, A9A9, AAAA, ABAB, BABA, BBBB, BCBC, CBCB, CCCC, CDCD, DCDC, DDDD, DEDE, EDED, EEEE, EFEF, FEFE, FFFF, 0000 (hexadecimal)

These are 2064 words. The last 16 lie behind the window and are used by copies that run over its end. A copy that is written near the end of the window also goes on into them.

## Open questions and notes

- This rests on one tool, which has a reader for each kind. No search for a second one was made.

## Sources

- Dates: <https://en.wikipedia.org/wiki/Road_Avenger>, <https://en.wikipedia.org/wiki/Cobra_Command_(1984_video_game)>, <https://en.wikipedia.org/wiki/Ninja_Hayate>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
