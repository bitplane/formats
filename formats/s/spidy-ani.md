---
id: spidy-ani
name: "Spidy animation (Imperium Galactica ANI)"
also_known_as: ["SpidyAni"]
kinds: ["animation"]
extensions: ["ani"]
mime_types: []
platforms: ["DOS"]
developers: ["Digital Reality"]
first_released: "1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Spidy animation (Imperium Galactica ANI)

Films with sound from the game Imperium Galactica. They have 256 colours.

## How to recognise it

`SpidyAni2` at the start and `Pal ` at offset 19

## Versions and variants

The game Reunion uses another kind of the format. na_game_tool can't read it.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | converts the films to AVI |
| [Open Imperium Galactica](https://github.com/akarnokd/open-ig) (Java) | plays the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- Open Imperium Galactica: [`SpidyAniFile.java`](https://github.com/akarnokd/open-ig/blob/3b63c7602e0d649d7fa8b1a0a5aa39f5e9b02209/src/hu/openig/tools/ani/SpidyAniFile.java), [`RLE.java`](https://github.com/akarnokd/open-ig/blob/3b63c7602e0d649d7fa8b1a0a5aa39f5e9b02209/src/hu/openig/tools/ani/RLE.java) and [`LZSS.java`](https://github.com/akarnokd/open-ig/blob/3b63c7602e0d649d7fa8b1a0a5aa39f5e9b02209/src/hu/openig/tools/ani/LZSS.java), source of a reader
- [na_game_tool](https://nihav.org/game_tool.html) 0.6.0: `src/input/decoders/spidy.rs`, source of another reader

## Samples

The files are part of the game.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the sources of both readers. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `SpidyAni` |
| 8 | 1 | version, the digit `2` |
| 9 | 2 | flags: 1 packed, 4 second kind of codes, 32 packed once more with LZSS |
| 11 | 2 | number of pictures |
| 13 | 2, 2 | width and height |
| 17 | 2 | language: 1 English, 2 Hungarian |

Then come blocks:

- `Pal `: 256 colours of 3 bytes, red, green and blue, from 0 to 63
- `Hang` (Hungarian for sound): 1270 bytes, one channel, 22,050 values in a second with 8 bits and sign
- `Data`: a picture, or some of its rows. A picture with more than 65,536 pixels has several such blocks from the top down

A `Data` block begins with its length after LZSS (2 bytes, only with flag 32), its length in the file (2 bytes), and the width and height of the part (2 bytes each). If the length in the file is 65,535, this block isn't packed with LZSS, and the first number is its length.

**Codes.** A block changes the picture before, from left to right, row after row:

| Code | Meaning |
|---|---|
| 0–127 | without flag 4: one pixel of this colour |
| 0 | with flag 4: a number (2 bytes), and that many pixels |
| 1–127 | with flag 4: that many pixels follow |
| 128 | a number (2 bytes): leave out that many pixels |
| 129–191 | leave out (code − 128) pixels |
| 192 | a number (2 bytes) and a colour, which is repeated that many times |
| 193–255 | a colour, which is repeated (code − 192) times |

**LZSS.** A byte of flags for eight steps, lowest bit first. For 1 a byte is copied. For 0 two bytes follow: the lower 8 bits of a place, then its upper 4 bits (high half) and the length less 3 (low half). The place is in a ring of 4096 bytes. The ring begins with zeros, and writing begins at 4078.

## Open questions and notes

With sound, a picture lasts as long as one sound block. Without it, Open Imperium Galactica uses a list with a speed for each file.

## Sources

- [TrID's list](https://mark0.net/soft-trid-deflist.html): the same mark
- Date: <https://en.wikipedia.org/wiki/Imperium_Galactica>
- [`SpidyAniFile.java`](https://github.com/akarnokd/open-ig/blob/3b63c7602e0d649d7fa8b1a0a5aa39f5e9b02209/src/hu/openig/tools/ani/SpidyAniFile.java)
- [`RLE.java`](https://github.com/akarnokd/open-ig/blob/3b63c7602e0d649d7fa8b1a0a5aa39f5e9b02209/src/hu/openig/tools/ani/RLE.java)
- [`LZSS.java`](https://github.com/akarnokd/open-ig/blob/3b63c7602e0d649d7fa8b1a0a5aa39f5e9b02209/src/hu/openig/tools/ani/LZSS.java)
- [na_game_tool](https://nihav.org/game_tool.html)
