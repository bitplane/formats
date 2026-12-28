---
id: brain-dead-13-film
name: "Film of Brain Dead 13"
also_known_as: ["BD.DAT"]
kinds: ["animation"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["ReadySoft"]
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

# Film of Brain Dead 13

Films with 320 × 200 pixels and 256 colours from the DOS version of the game Brain Dead 13 (1995). All films stand in one file, BD.DAT. A background is stored apart and can be moved, and the figures are drawn over it.

## How to recognise it

A film starts with two parts with the numbers 10 and 11. BD.DAT itself has no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | takes BD.DAT apart and turns a film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/archives/bd13.rs` (BD.DAT) and `src/input/decoders/bd13.rs` (film)

## Samples

None recorded yet.

## Original software

- [Brain Dead 13, Dutch edition](https://archive.org/details/brain-dead-13-ibm-pc-netherlands), ReadySoft, November 1995, for DOS
- [Brain Dead 13, demo](https://archive.org/details/Braindead13_1020), April 1995, for DOS. It has many small `.DAT` files and no `BD.DAT`

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**BD.DAT** starts with the size of its list (4 bytes). The list has 12 bytes for each film: number, offset, size.

**Film.** A film is a row of parts. Each starts with the offset of the next part, counted from the start of the film (4 bytes), and its kind (2 bytes). The value 0x80000000 as offset ends the film.

| Kind | Data after these 6 bytes |
|---|---|
| 10 | unknown |
| 11 | samples in a second / 1000 (2 bytes) |
| 0 | background |
| 1 | changes |
| 2 | sound: size (4 bytes), offset of the data in the film (4 bytes), samples of 8 bits without sign, two channels |
| 5 | the picture is ready |
| 6 | palette: number of colours (2 bytes), offset of the data (4 bytes), red, green, blue up to 63 |

There are 12 pictures in a second.

**Background:** shift x, shift y, left, right, top, bottom (2 bytes each), size of the data (4 bytes), offset of the data (4 bytes), data. The data are packed:

| Byte | Meaning |
|---|---|
| 0x00–0x7F | this many plain pixels follow |
| 0x80 | end |
| 0x81–0xFF | 256 − byte pixels get the colour that follows |

If shift, left and top are 0, right is 320 and bottom is 200, this is a whole picture. Otherwise it only holds the strips that come into view when the picture moves. For each row y from 0 to 199: rows from top to bottom − 1 are given whole, all other rows only from the column left to right − 1 (nothing if both are 0). They are written into the background at row y + shift y and column x + shift x, both going round at the edges.

**Changes:** shift x (2 bytes), shift y (2), flag (2), size of the data (4), offset of the data (4), data. If one of the first three isn't 0, the background is first drawn over the whole picture. A pixel of the picture at x, y then comes from the background at column x − shift x and row y + shift y, going round at the edges. After that the data change the picture from the top left on:

| Byte | Meaning |
|---|---|
| 0x00 | a length (2 bytes) and a colour for all these pixels |
| 0x01–0x7F | this many plain pixels follow |
| 0x80 | end |
| 0x81–0xFF | 256 − byte pixels get the colour that follows |

Two colours are special: 0 leaves the pixel as it is, 255 takes the background at the same place (without shift).

There are two picture buffers that are used in turn. What isn't drawn keeps the state of **two** pictures before.

## Open questions and notes

- This rests on one tool. No search for a second reader was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Brain_Dead_13>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
