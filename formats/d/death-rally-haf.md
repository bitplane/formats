---
id: death-rally-haf
name: "HAF animation (Death Rally)"
also_known_as: []
kinds: ["animation"]
extensions: ["haf"]
mime_types: []
platforms: ["DOS"]
developers: ["Remedy Entertainment"]
first_released: "<=1996"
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

# HAF animation (Death Rally)

The animations of the racing game Death Rally (1996). Every picture is stored whole, with its own palette, and packed the way a GIF picture is.

## How to recognise it

There is no signature. The first number is the number of pictures.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/haf.rs`

## Samples

None recorded yet.

## Original software

- [Death Rally, shareware 1.1](https://archive.org/details/DRALLYSW), Remedy and Apogee, December 1996, for DOS
- [Death Rally](https://archive.org/details/death-rally-1996-dos), 1996, the CD, for DOS
- [Death Rally for Windows](https://archive.org/details/death-rally-win-10_202204), Remedy's later free edition for Windows

None of them was opened for this page. The data of the shareware edition stand inside `.BPA` archives.

## Related formats

- [Death Rally picture (BPK)](../d/death-rally-bpk.md): still pictures of the same game

## Technical specification

Numbers have 2 bytes, low byte first.

The file starts with the number of pictures n, then n bytes that pick the sound effects, then n bytes with the time each picture stays, in 1/70 second. A time is never 0.

Then come the pictures. All are 320 × 200 pixels with 8 bits per pixel:

| Size | Meaning |
|---|---|
| 2 | number of bytes that follow, with the palette |
| 768 | palette: 256 colours of red, green and blue, each from 0 to 63 |
| rest | the packed pixels, top row first |

The packed pixels are the same as in a GIF file: a byte with the number of bits of a pixel, then blocks with a length byte in front, and at the very end the byte 0x3B. Inside the blocks is LZW, with the lowest bit of a byte first. With b bits for a pixel, the clear code is 2^b, the end code 2^b + 1 and the first free code 2^b + 2. Codes start with b + 1 bits and grow to 12 bits at most, each time the next free code reaches a power of two.

There is one slip by the program that made the files. If the end code comes just when the codes should grow by one bit, it is still written with the old number of bits.

## Open questions and notes

- This rests on one reader. No search for a second one was made.
- What the numbers for the sound effects stand for isn't known from the source.

## Sources

- Date: <https://en.wikipedia.org/wiki/Death_Rally>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
