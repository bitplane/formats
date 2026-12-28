---
id: ascaron-sks
name: "SKS video (Ascaron)"
also_known_as: ["Patrizier II video"]
kinds: ["animation"]
extensions: ["sks"]
mime_types: []
platforms: ["Windows"]
developers: ["Ascaron"]
first_released: "<=2000"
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

# SKS video (Ascaron)

Videos from games by the German firm Ascaron, such as Patrizier II (Patrician II, 2000). Each frame is a JPEG picture. The file has no sound that the reader knows of.

## How to recognise it

The file starts with the letters `SK10`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/sks.rs` and `FORMATS.md`

## Samples

None recorded yet.

## Original software

- [Patrician II, demo](https://archive.org/details/Patrician2_DemoUK_Intro_exe), 2001, for Windows
- [Patrizier II](https://archive.org/details/patrizier-2-german), November 2000, the German disc, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `SK10` |
| 0x04 | 4 | width, a multiple of 4 |
| 0x08 | 4 | height, a multiple of 4 |
| 0x0C | 4 | frames in a second |
| 0x10 | 4 | number of frames |
| 0x14 | 12 | unknown |
| 0x20 | 8 each | for each frame: its place in the file and its size |

After the last frame the table has one more entry. Its place is the end of the last frame or later, and its size is 0xCDCDCDCD.

A frame is a JPEG picture with one difference: the two colour parts have changed places. What a normal JPEG reader takes for Cb is Cr, and the other way round.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Patrician_II:_Quest_for_Power>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
