---
id: hammer-of-the-gods-c13
name: "C13 film (Hammer of the Gods)"
also_known_as: []
kinds: ["animation"]
extensions: ["c13"]
mime_types: []
platforms: ["DOS"]
developers: ["Holistic Design"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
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

# C13 film (Hammer of the Gods)

Films of the strategy game Hammer of the Gods. They are ordinary FLI films that are packed as a whole with LZSS.

## How to recognise it

There is no signature. The first 4 bytes are the size of the unpacked film. Only after unpacking can the bytes 11 AF of FLI be found at offset 4 of the film.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fli.rs`, function `c13_unpack`: a reader

## Samples

- In `hammer.zip` of the first item below: `INTRO/CYCLE.C13` (599,340 bytes) and `INTRO/INTRO.C13` (11,436,766 bytes)

## Original software

- [Hammer of the Gods, demo](https://archive.org/details/HammeroftheGods_1020), DOS
- [Hammer of the Gods](https://archive.org/details/hammer-of-the-gods), DOS, disc
- [Hammer of the Gods](https://archive.org/details/Hammer_of_the_Gods_New_World_Computing_1994), DOS, disc, 1994

None of them was opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) describes the film inside.

## Technical specification

The file starts with the unpacked size (4 bytes, low byte first). The packed data follow and end when this size is reached. Unpacked, they are a film as described in [FLI / FLC (Autodesk Animator)](../f/fli-flc.md).

**Packing.** A window of 8192 bytes holds the bytes that were unpacked last. At first it is filled with 0, and writing starts at place 0. A byte with eight flags stands in front of each eight steps, the lowest bit first:

- 1: one plain byte
- 0: a number of 2 bytes, low byte first. Its low 3 bits + 2 are the length, 2 to 9. The other 13 bits are the distance back from the present place; 1 means the last byte

A copy can go on into the bytes that it has just written.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Hammer_of_the_Gods_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
