---
id: ecco-lms
name: "LMS video (Ecco the Dolphin)"
also_known_as: []
kinds: ["animation"]
extensions: ["lms"]
mime_types: []
platforms: ["Sega CD"]
developers: ["Novotrade International"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the CD"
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

# LMS video (Ecco the Dolphin)

Small videos from Ecco the Dolphin for the Sega CD. A frame has 128 × 128 pixels with 16 shades and is stored in the console's own tiles.

## How to recognise it

There is no signature. The length of the file is a multiple of 0x1D000 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/lms.rs` and `FORMATS.md`

## Samples

None recorded yet.

## Original software

- [Ecco the Dolphin](https://archive.org/details/ecco-the-dolphin-eu-1993-action-adventure-sega-cd-mega-cd) (Sega CD, European, Japanese and American editions, 1993). It was not opened for this page.

## Related formats

None known.

## Technical specification

The file has no header. It is a row of groups with 12 frames each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 98304 | 12 frames of 8192 bytes |
| 0x18000 | 2048 | skipped by the reader |
| 0x18800 | 10240 | sound of the first channel, of which the first 0x2274 bytes are used |
| 0x1B000 | 2048 | skipped by the reader |
| 0x1B800 | 10240 | sound of the second channel, in the same way |

**Frame:** 256 tiles of 8 × 8 pixels, 32 bytes each. A tile has 4 bytes for a row, with two pixels in a byte, the left one in the upper 4 bits. The tiles are ordered as if the picture were made of columns 8 pixels wide and 32 high: four tiles from top to bottom, then the next column to the right. After 16 columns the next band of 32 rows follows.

**Sound:** 8 bits. In a byte with the top bit set, the lower 7 bits are the height above the middle. Without it, they are the depth below the middle.

## Open questions and notes

- There is no palette in the file. The reader shows the 16 values as shades of grey, and its list of formats says that this is only a guess.
- The reader shows 15 frames a second and plays 11,025 samples a second for each channel. Both numbers come from it, not from the file.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: [Ecco the Dolphin](https://archive.org/details/ecco-the-dolphin-eu-1993-action-adventure-sega-cd-mega-cd)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- Maker: <https://en.wikipedia.org/wiki/Ecco_the_Dolphin_(video_game)>
