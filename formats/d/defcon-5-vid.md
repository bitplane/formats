---
id: defcon-5-vid
name: "VID video (Defcon 5)"
also_known_as: []
kinds: ["animation"]
extensions: ["vid"]
mime_types: []
platforms: ["DOS"]
developers: ["Millennium Interactive"]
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

# VID video (Defcon 5)

A video format with 256 colours from the game Defcon 5 (1995). A frame is drawn with filled squares of a few sizes, and what is left over is given pixel by pixel. Most editions of the game use Smacker videos instead, says the reader's list of formats.

## How to recognise it

There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/defcon5.rs` and `FORMATS.md`

## Samples

None recorded yet.

## Original software

- [Defcon 5](https://archive.org/details/Defcon_5_GT_Interactive_1995), GT Interactive, 1995, the CD, for DOS
- [Defcon 5 for the PlayStation](https://archive.org/details/psx_defcon5), November 1995

None of them was opened for this page. Which edition has films of this kind is not known.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, low byte first, if nothing else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of frames |
| 2 | 2 | width in units of 8 pixels |
| 4 | 2 | height in units of 8 pixels |
| 6 | 2 | sound samples for one channel in each frame |
| 8 | 2 | a colour number, which the reader doesn't use |
| 10 | 2 | unknown |
| 12 | 2 | first colour that changes in each frame |
| 14 | 2 | number of colours that change in each frame |
| 16 | 768 | palette: red, green and blue from 0 to 63 |
| 784 | 1 | number of square sizes k |
| 785 | k | the sizes: width and height of a square in pixels, a power of two |

Then follows the size of the picture data for each frame, 2 bytes each. The frames come right after that. A frame has:

1. the colours that change, 3 bytes each
2. the sound of the left channel, then of the right one, 8 bits without a sign
3. the picture data, whose size is in the table

**Picture data:** the frame starts out as all zeros. For each square size in the order of the header there is a list: a colour (1 byte), then the places of the squares that get this colour, 2 bytes each with the high byte first, then 0xFF. Then comes the next colour. The colour 0 ends the list of this size. A place counts units of 2 pixels from the upper left corner, row by row.

After the last list one byte follows for each pixel that is still 0, from left to right and from top to bottom.

## Open questions and notes

- Sound is played at 22,050 samples a second and the video at 12 frames a second. Both numbers come from the reader, not from the file.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Defcon_5_(1995_video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
