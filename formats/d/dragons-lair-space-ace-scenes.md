---
id: dragons-lair-space-ace-scenes
name: "Dragon's Lair and Space Ace scenes (ReadySoft)"
also_known_as: ["ReadySoft scenes", "Space Ace PC scenes", "Dragon's Lair PC scenes"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["ReadySoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "extension", "samples"]
---

# Dragon's Lair and Space Ace scenes (ReadySoft)

The scenes of two cartoon films to play, Dragon's Lair and Space Ace, in the versions that ReadySoft made for the PC with 256 colours. The two games use different formats.

## How to recognise it

Neither has a signature. In Space Ace each part starts with the offset of the next one. In Dragon's Lair the parts start at offset 128, and their fifth number is a letter, `A` or `B`.

## Versions and variants

| Game | Layout |
|---|---|
| Space Ace | a row of parts with offsets; picture larger than the screen that can be moved; packed column by column |
| Dragon's Lair | head of 128 bytes; packed row by row, in four sets of columns |

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts both. It warns that its result for Space Ace is wrong and only sometimes looks like a picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/ace.rs` and `lair.rs`: readers

## Samples

None recorded yet.

## Original software

- [Dragon's Lair CD-ROM](https://archive.org/details/dragons-lair-cd-rom-1993), ReadySoft, 1993, for DOS
- [Dragon's Lair](https://archive.org/details/dragons-lair-1993-readysoft-cd), another copy of the disc
- [Space Ace CD-ROM](https://archive.org/details/space_ace_cd-rom_us_ca_1995_win_mac), 1995, for Windows and Classic Mac OS. Whether these discs use the formats of this page was not checked

## Related formats

None known.

## Technical specification

Numbers have the low byte first, unless something else is said. Both show 320 × 200 pixels.

**Space Ace.** The frame is built like that of [Film of Brain Dead 13](../b/brain-dead-13-film.md), a later game of the same company: each part starts with the offset of the next part in the file (4 bytes) and its kind (2 bytes). The value 0x80000000 as offset ends the film. A part names the offset of its data once more; the data follow at once.

| Kind | Data after these 6 bytes |
|---|---|
| 0 | background: shift x, shift y, left, right, top, bottom (2 bytes each), offset of the data (4), data |
| 1 | changes: shift x, shift y (2 each), offset of the mask (4), offset of the data (4), mask (134 bytes), data |
| 2 | sound: size (4), offset of the data (4), samples of 8 bits without a sign, two channels, 11,025 in a second |
| 5 | the picture is ready |
| 6 | palette: number of colours (2), offset (4), red, green, blue up to 63 |

There are 12 pictures in a second.

*Background.* It has 328 × 208 pixels. The data are packed:

| Byte | Meaning |
|---|---|
| 0x00 | nothing |
| 0x01–0x7F | this many plain pixels follow |
| 0x80 | end |
| 0x81–0xFF | 256 − byte pixels get the colour that follows |

The pixels come column by column, each from the top down. The first columns are 0, 4, 8 and so on across the whole width, then come 1, 5, 9 and so on, then 2, 6, 10, then 3, 7, 11. The colour 0 leaves the old pixel. If left, top and both shifts are 0, right and bottom are the width and height of the picture. Otherwise right − left and bottom − top are the size of a part that is put at left + shift x and top + shift y, going round at the edges; if right is 0, it has the full width of 328, if bottom is 0, the full height of 208. If right and bottom are both 0, the background is cleared to colour 0 and the data aren't used.

*Changes.* The mask has one bit for each square of 8 × 8 pixels, the highest bit of a byte first. A row has 41 bits, of which the first 40 are on the screen. 1 means that the square is taken from the background, moved by the last shift that a **background** part gave: the pixel at x, y comes from column x + shift x and row y + shift y, going round. After the mask come the packed changes, if the part doesn't end there. They have four sections, for the columns 0, 4, 8 …, then 1, 5, 9 …, then 2, 6, 10 …, then 3, 7, 11 …. Each goes down its columns from the left to the right:

| Byte | Meaning |
|---|---|
| 0x00 | nothing |
| 0x01–0x7F | this many plain pixels follow, one under the other. The colour 0 leaves the old pixel |
| 0x80 | end of the section |
| 0x81 | go on with the next column of the section |
| 0x82–0xFF | 256 − byte pixels get the colour that follows. The colour 0 leaves them as they are |

A column also ends when 200 rows are done. There are two picture buffers that are used in turn, so what isn't drawn keeps the state of two pictures before.

**Dragon's Lair.** The first 128 bytes are a head, in which only the byte at 8 is known: the frames in a second, up to 30. Then the parts follow:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | a count, **high** byte first |
| 2 | 4 | size of the whole part |
| 6 | 4 | unknown |
| 10 | 4 | kind: the first letter is `A` or `B` |
| 14 | 20 | unknown |

*Kind B* is a whole picture. If the part has 0x168F4 bytes, 0x6BD0 bytes of sound come first. Then follow the palette (768 bytes, red, green, blue up to 255) and the plain pixels: the columns 0, 4, 8 … of all rows, then the columns 1, 5, 9 … of all rows, then 2, 6, 10 …, then 3, 7, 11 …. This picture isn't shown itself. It is the start for the parts of kind A.

*Kind A* is a frame:

1. sound: 22,080 / frames in a second bytes (the division drops the rest). Samples have 8 bits without a sign, one channel; the tool plays them at 22,050 in a second
2. only in some frames the letters `MAP` and a mask of 125 bytes, one bit for each square of 8 × 8 pixels. The tool doesn't use it
3. three bytes 0 and 189 bytes: colours 0 to 63 of the palette, up to 255. The other colours stay
4. the packed picture

The picture starts as a copy of the last picture of kind B, not of the last frame. The packed data have four sections for the four sets of columns, as above. Each section goes through the picture in strips of four rows, that is 320 pixels of its set. A strip ends with a byte 0, also when it is full. The other bytes give a length n in their low 6 bits:

| Highest 2 bits | Meaning |
|---|---|
| 01 | n + 1 plain pixels follow |
| 10 | n + 1 pixels stay as in the picture of kind B |
| 11 | n + 1 pixels get the colour that follows |

A step can run from one row into the next inside a strip.

## Open questions and notes

- The tool's list of formats says about Space Ace: "Decoding is incorrect but sometimes video is recognizable". So something in the description above is wrong or missing.
- For a part of the background the tool adds the place of the part before it works out the order of the columns, and takes the width of the part for the order. This looks like a slip. The description above says what the numbers seem to mean.
- This rests on one tool with a reader for each game. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
