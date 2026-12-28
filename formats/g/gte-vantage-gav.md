---
id: gte-vantage-gav
name: "GAV film (GTE Vantage)"
also_known_as: []
kinds: ["animation"]
extensions: ["gav"]
mime_types: []
platforms: ["DOS"]
developers: ["GTE Vantage"]
first_released: "<=1996"
date_basis: "sourced limit: the films on a demo disc of the maker are dated January to July 1996, [archive.org](https://archive.org/details/PC_CD-ROM_Demo_Disc_Titanic_NCAA_Championship_Basketball_Timelapse_GTE_Vantage_1)"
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

# GAV film (GTE Vantage)

Films with 256 colours and up to 320 × 200 pixels. They are known from a trial version of the game NCAA Championship Basketball (1996, DOS). Each frame is packed on its own with simple runs.

## How to recognise it

The file starts with the letters `GAV` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/gav.rs`

## Samples

- The demo disc with Titanic, linked below, has `NCAA/FTHROW/KENTFREE.GAV` (1,291,203 bytes), `NCAA/FTHROW/UCLAFREE.GAV` (1,338,220 bytes), and in `NCAA/GAV` `CELEBR8.GAV` (6,272,271 bytes), `CREDIT1.GAV` (919,179 bytes), `CREDIT2.GAV` (919,178 bytes), `CREDIT3.GAV` (869,882 bytes) and `GTEO.GAV` (6,107,331 bytes)

## Original software

- [Demo disc with Titanic, NCAA Championship Basketball and Timelapse](https://archive.org/details/PC_CD-ROM_Demo_Disc_Titanic_NCAA_Championship_Basketball_Timelapse_GTE_Vantage_1): 1996, GTE; the demo of the basketball game is `NCAA/BBDEMO.EXE` (799,303 bytes)
- [Game Demo Pack](https://archive.org/details/PC_CD-ROM_Demo_Disc_3-Game_Demo_Pack_GTE_Entertainment_1996): 1996, GTE Entertainment, disc image
- [NCAA Championship Basketball, demo](https://archive.org/details/NCAA_demo_zip): `NCAA_demo.zip` (4,809,614 bytes), files of December 1995; its list has no `.GAV` file

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GAV ` |
| 4 | 4 | number of frames |
| 8 | 2 | frames in a second, 1 to 30 |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 1 | 0 if one palette serves for all frames |
| 15 | 1 | unknown |
| 16 | 768 | 256 colours: red, green, blue from 0 to 63 |
| 784 | | frames |

**Frame:** size (4). If the byte at offset 14 isn't 0, a palette of 768 bytes follows, which is included in the size. Then the pixels, row by row from the top left:

| Byte | Meaning |
|---|---|
| 0x00 | end of the frame. What is missing isn't defined |
| 0x01–0x7F | this many plain pixels follow |
| 0x80–0xFF | byte − 0x80 times the colour that follows |

## Open questions and notes

- The reader reads the number at offset 8 but always gives out 12 frames in a second.

## Sources

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [Demo disc of GTE](https://archive.org/details/PC_CD-ROM_Demo_Disc_Titanic_NCAA_Championship_Basketball_Timelapse_GTE_Vantage_1): names, sizes and dates of the films
- [VGTimes: NCAA Championship Basketball](https://vgtimes.com/games/ncaa-championship-basketball/): year and platform of the game
