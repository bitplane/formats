---
id: 7th-level-bin
name: "BIN graphics and films (7th Level)"
also_known_as: ["7L", "7LB", "7lev_bin", "7lev_movie", "mov_toc", "mov_data"]
kinds: ["game graphics, sprite or bitmap font", "animation", "document, catalogue or container"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["7th Level"]
first_released: "<=1994"
date_basis: "sourced limit: the `.BIN` files of June 1994 in the [demo of Monty Python's Complete Waste of Time](https://archive.org/details/MPYTHON_zip)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# BIN graphics and films (7th Level)

Pictures and films in the large files of games by 7th Level, such as Monty Python & the Quest for the Holy Grail, Monty Python's Complete Waste of Time and Ace Ventura. A picture has 256 colours and the bottom row first. The rows are run-length coded or packed with LZW. A film is a list of such pictures and pieces of sound.

## How to recognise it

The file starts with `7Lb`, `7LB` or `7L` and more bytes, see the table below.

## Versions and variants

| First 4 bytes | Game |
|---|---|
| `7Lb`, 1 | Ace Ventura |
| `7LB`, 1 | Monty Python & the Quest for the Holy Grail |
| `7L`, 1, 0 | Monty Python's Complete Waste of Time |

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | takes the pictures out as PPM files and converts the films in a second step. Its list of formats says that unknown files aren't always taken out correctly and that some pictures can get a wrong palette |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/archives/seventhlev.rs` and `src/input/decoders/seventhlev.rs`: a reader

## Samples

- [Complete Waste of Time, demo](https://archive.org/details/MPYTHON_zip): `DEMOOPEN.BIN` and `HERALD.BIN` of June 1994
- [The Quest for the Holy Grail](https://archive.org/details/monty-python-quest-for-holy-grail): the folder `GRAIL`, such as `ANTHRAX.BIN` and `BLCKNITE.BIN`. The disc also has demos of other games in `GRAIL/SAMPLER`
- [Ace Ventura, sampler](https://archive.org/details/swizzle_demu_ACE): nine files of August 1996 in `ACE.zip`, such as `ACE/FACT_MN.BIN`
- [Arcade America, sampler](https://archive.org/details/Arcade_America_Sampler_7th_Level_1995): the folders `ARCADE` and `BEAST`

## Original software

- [Monty Python's Complete Waste of Time, demo](https://archive.org/details/MPYTHON_zip), 1994, for Windows
- [Arcade America, sampler](https://archive.org/details/Arcade_America_Sampler_7th_Level_1995), 1995, for Windows
- [Monty Python & the Quest for the Holy Grail](https://archive.org/details/monty-python-quest-for-holy-grail), 1996, for Windows
- [Ace Ventura, sampler](https://archive.org/details/swizzle_demu_ACE), 1996, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Ace Ventura and Holy Grail.** At offset 0xF2 (Ace Ventura) or 0xE2 (Holy Grail) stand 12 pairs of offset and size (4 bytes each) for the tables 0 to 11. A size of 0 means that there is no such table. Table 0 is the list of files, table 6 the palette.

**Complete Waste of Time:**

| Offset | Size | Meaning |
|---|---|---|
| 0x54 | 2 | number of files n |
| 0x56 | 2 | number of colours |
| 0x58 | 2 | size of a text |
| 0x5A | 10 | unknown |
| 0x64 | 2 | size a of a table |
| 0x66 | 4 | unknown |
| 0x6A | 4 | size b of the first part |
| 0x6E | 8 | unknown |
| 0x76 | 10 × n | list of files |

The palette starts at 0x76 + 10 × n + b + a. If a is 0, 0xD9 takes its place in the sum. The text follows the palette.

**List of files,** 10 bytes for each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind |
| 2 | 4 | offset |
| 6 | 4 | size |

| Kind | Ace Ventura, Holy Grail | Waste of Time |
|---|---|---|
| 1 | picture | picture |
| 2 | film, in turn the data and the list of its frames | |
| 3 | | sound |
| 4 | music | |
| 9 | sound | |

In the Waste of Time the offsets of the unknown kinds above 10 count from the end of the list.

**Palette:** 4 bytes for each colour, red, green, blue up to 255 and one unused. The first one is for the colour **10** of the pictures. The first ten colours aren't in the file; they are probably those that Windows sets itself.

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | probably the size of the head |
| 2 | 2 | width |
| 4 | 2 | length of a row in memory, at least the width |
| 6 | 2 | height |
| 8 | 2 | packing |
| 10 | 2 | x, with a sign (used in films) |
| 12 | 2 | y, with a sign |
| 14 | 6 | unknown |
| 20 | | data |

The **bottom row comes first**.

| Packing | Meaning |
|---|---|
| 0 | pieces |
| 1, 2 | pieces; the colour 0 leaves the old pixel (films) |
| 0x80 | run lengths |
| 0x82 | run lengths; the colour 0 leaves the old pixel (films) |

*Pieces.* Each starts with a number of 2 bytes. 0xE000 is the end. The highest 3 bits are the method, the other 13 the length n of what follows:

| Method | Data |
|---|---|
| 0 | n plain bytes |
| 2, 3, 4 | n − 2 once more (2 bytes) and n − 2 bytes packed with LZW, with codes of 10, 11 or 12 bits |

*LZW.* All codes of a piece have the same width and are read from the highest bit of a byte down. The codes 0 to 255 are single bytes. The highest code (1023, 2047 or 4095) is the end. There is no code for clearing. The first code is a single byte. After each further code a new entry is made, from 256 on: the string of the code before and the first byte of the present one. A code that is equal to the next free number stands for the string before with its own first byte added. When all numbers are used, no more entries are made. Each piece starts with an empty table.

After unpacking, the rows have the length given at offset 4 if there are more than width × height bytes, otherwise the width.

*Run lengths.* First come 2 bytes for each row, probably its offset or size. Then the rows follow, each with these steps:

| Byte | Meaning |
|---|---|
| 0x00 | end of the row |
| 0x01–0x7F | this many pixels get the colour that follows |
| 0x80–0xFE | 255 − byte plain pixels follow |
| 0xFF | a length (1 byte), and so many plain pixels follow |

**Film.** The list of frames starts with 2 unknown bytes. Then come 8 bytes for each part, up to its end:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind: 0 or 1 a picture, 2 sound |
| 2 | 2 | size |
| 4 | 4 | offset in the data of the film |

The first picture of kind 0 gives the size of the film. The place of each further picture is worked out from its x and y, each by itself: if x is equal to that of the first picture, it starts at the left edge. Otherwise x is the column if it isn't negative. If it is negative, the column is half the difference of the two widths less the amount of x, at least 0. The same goes for y and the rows from the top.

The tool shows 8 pictures in a second. The sound is IMA ADPCM with one channel and 22,050 samples in a second, the lower half of a byte first. Its state starts with 0 and goes on from part to part.

## Open questions and notes

- Table 0 is called a "catalogue" in the tool, the other tables are "global resources". Their meaning isn't known, apart from the palette.
- This rests on one tool with a reader for the file and one for the films. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Monty_Python_%26_the_Quest_for_the_Holy_Grail>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
