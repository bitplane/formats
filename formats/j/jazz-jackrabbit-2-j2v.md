---
id: jazz-jackrabbit-2-j2v
name: "J2V video (Jazz Jackrabbit 2)"
also_known_as: ["CineFeed"]
kinds: ["animation"]
extensions: ["j2v"]
mime_types: []
platforms: ["Windows"]
developers: ["Epic MegaGames"]
first_released: "<=1998"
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

# J2V video (Jazz Jackrabbit 2)

Cutscenes of the platform game Jazz Jackrabbit 2 (1998). The steps, the places of copies and the pixels are stored as four streams, each packed with zlib.

## How to recognise it

The file starts with the letters `CineFeed`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/jazz2.rs`: a reader

## Samples

- [Jazz Jackrabbit 2](https://archive.org/details/jazz-jackrabbit-2): the folder `Resources` has nine films, such as `Intro.j2v`, `Ending.j2v` and `Logo.j2v`

## Original software

- [Jazz Jackrabbit 2, shareware version](https://archive.org/details/jazz2shareware), April 1998, for Windows
- [Jazz Jackrabbit 2, demo](https://archive.org/details/jazzjackrabbit-2-rollingdemo), 1998, for Windows
- [Jazz Jackrabbit 2](https://archive.org/details/jazz-jackrabbit-2), 1998, for Windows
- [Jazz Jackrabbit 2: Holiday Hare](https://archive.org/details/HolidayHare), 1998, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `CineFeed` |
| 8 | 4 | size of the file |
| 12 | 4 | check sum (CRC) |
| 16 | 4 | width, up to 640 |
| 20 | 4 | height, up to 480 |
| 24 | 2 | bits of a pixel, 8 |
| 26 | 2 | time of a frame in thousandths of a second |
| 28 | 4 | number of frames |
| 32 | 20 | sizes, not used by the reader |

From 52 on, groups of four blocks follow up to the end of the file. Each block has its size (4 bytes, can be 0) and data. The first block of all groups together is one zlib stream, and so are the second, the third and the fourth. Unpacked they are:

1. steps
2. columns of copies, 2 bytes each
3. rows of copies, 1 byte each
4. pixels and colours

The blocks don't have to match the frames. The simplest way is to unpack all four streams first and then take what each frame needs.

**Frame.** The first byte of the steps is 1 if a palette stands next in the fourth stream: 256 colours of 4 bytes, red, green, blue and one unused. Then come the steps for each row, from the top:

| Byte | Meaning |
|---|---|
| 0x00 | a length (2 bytes from the steps), so many plain pixels |
| 0x01–0x7F | this many plain pixels |
| 0x80 | end of the row |
| 0x81 | a length (2 bytes from the steps), copy |
| 0x82–0xFF | copy byte − 106 pixels, that is 24 to 149 |

Plain pixels are taken from the fourth stream. A copy takes its first pixel from column c of the **frame before**, with c from the second stream, and from row y + d − 127 with y the present row and d from the third stream. A row always needs the 0x80, also if it is full. Pixels between the last step and the end of a row stay as they were.

The films have no sound of their own.

## Open questions and notes

- This rests on one reader. No search for a second one was made.
- [Jazz Jackrabbit cutscene (.0sc)](../j/jazz-jackrabbit-cutscene.md) is the format of the first game.

## Sources

- Date: <https://en.wikipedia.org/wiki/Jazz_Jackrabbit_2>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
