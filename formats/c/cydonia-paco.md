---
id: cydonia-paco
name: "Paco film (Cydonia)"
also_known_as: []
kinds: ["video"]
extensions: ["pac"]
mime_types: []
platforms: ["Windows"]
developers: ["Aneiva Interactive"]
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
needs: ["date", "samples"]
---

# Paco film (Cydonia)

Films with 256 or 65,536 colours from the adventure game Cydonia: Mars – The First Manned Mission (1998). Frames are packed with a relative of Deflate that has fixed codes. It isn't the PACo format of the games Hell Cab and Iron Helix.

## How to recognise it

The file starts with the letters `Paco`, a byte 1 and the number 7.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/cydonia.rs`
- [RFC 1951](https://www.rfc-editor.org/rfc/rfc1951), Deflate, for the tables of the fixed codes

## Samples

None recorded yet.

## Original software

The game was sold again in 1999 as Lightbringer. The [collection of DreamCatcher discs](https://archive.org/details/digitoxin_20250926_235049) has it as five CDs and as a DVD. There is also a [manual](https://archive.org/details/LIGHTBRINGER_ADVENTURE_ON_MARS). None of the discs was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. After `Paco` the file is a row of parts: kind (1 byte), size of the data (4 bytes), data.

| Kind | Data |
|---|---|
| 1 | the head, only as the first part: width (2), height (2), number of frames (2), 1 if there is sound (1). The tool only takes 640 × 320 |
| 2 | picture made of squares |
| 3 | picture without squares |
| 4 | palette, red, green, blue up to 255. A film with a palette before its first picture has 256 colours, all others 2 bytes for a pixel |
| 5 | sound: samples of 16 bits with a sign |
| 20 | silence: number of bytes (4) |

The sound is normally stereo with 22,050 samples in a second. If the first sound part has 44,100 bytes, it is mono, and with 22,050 bytes mono with 11,025 samples. A frame lasts as long as 1471 samples at 22,050 in a second.

**Codes.** Both kinds of pictures use the fixed codes of Deflate for bytes, lengths and distances, with these differences:

- bits are taken from the highest of a byte down, also those that are added to lengths and distances
- the code 256 doesn't end the data but copies 2 bytes
- the code 286 is used in pictures of kind 3: 6 bits n follow, and n + 3 bytes are taken from the same place in the frame before
- there is no end code. The data end when the picture is full

**Kind 3:** the unpacked bytes are the picture, top row first.

**Kind 2:** the unpacked bytes describe squares of 8 × 8 pixels, from left to right and from top to bottom. For each there is a number of 3 bytes. If it is below 632 × 312 = 197,184, the square is taken from the frame before: column = number modulo 632, row = number / 632. Otherwise the 64 pixels follow, row by row.

## Open questions and notes

- The source doesn't name Deflate. That the codes are the same was found by comparing the numbers with RFC 1951.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cydonia:_Mars_-_The_First_Manned_Mission>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [RFC 1951](https://www.rfc-editor.org/rfc/rfc1951)
