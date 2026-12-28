---
id: zork-rlf
name: "RLF animation (Zork Nemesis, Zork: Grand Inquisitor)"
also_known_as: ["RLF"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["rlf"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Activision"]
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
needs: ["date"]
---

# RLF animation (Zork Nemesis, Zork: Grand Inquisitor)

Animations with 32,768 colours for moving parts of the scenes in the later Zork adventures by Activision. Frames are packed as runs of 16-bit pixels.

## How to recognise it

The file starts with the letters `FELR`, and has `FNIC` at offset 0x14. These are `RLEF` and `CINF` written backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays them in the Zork games |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM, `rlf_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/zvision/video/rlf_decoder.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/rlf.rs` and `FORMATS.md`: a second reader that agrees

## Samples

From the two demos:

- [`ZASSETS/THMEA81C.RLF`](https://archive.org/download/Zork_Nemesis_demo/Zork_Nemesis_demo.iso/ZASSETS%2FTHMEA81C.RLF) (20,712 bytes)
- [`ZASSETS/TH4EA11C.RLF`](https://archive.org/download/Zork_Nemesis_demo/Zork_Nemesis_demo.iso/ZASSETS%2FTH4EA11C.RLF) (49,296 bytes)
- [`DATA/ZASSETS/UC6EA012.RLF`](https://archive.org/download/ZGIDEMO/ZGI_DEMO.zip/DATA%2FZASSETS%2FUC6EA012.RLF) (14,344 bytes)
- [`DATA/ZASSETS/GP0AA041.RLF`](https://archive.org/download/ZGIDEMO/ZGI_DEMO.zip/DATA%2FZASSETS%2FGP0AA041.RLF) (71,310 bytes)

## Original software

- [Zork Nemesis, demo](https://archive.org/details/Zork_Nemesis_demo), Activision, 1996, disc image
- [Zork: Grand Inquisitor, demo](https://archive.org/details/ZGIDEMO), Activision, 1997, Windows
- [Zork Nemesis](https://archive.org/details/msdos_Zork_Nemesis_1996), 1996, DOS

## Related formats

- [Zork PMV film](../z/zork-pmv.md): the videos of an earlier Zork game, Return to Zork

## Technical specification

Numbers have 4 bytes, low byte first. The file is a row of parts. Each begins with four letters, written backwards, and the size of the part with these 8 bytes.

| Letters | Size | What follows |
|---|---|---|
| `FELR` | 20 | 2 numbers that seem to be 1 always, then the number of frames |
| `FNIC` | 16 + 32 × n | a number that seems to be 1, then n, the number of packings. For each packing: the number 2, a name (24 bytes) and four letters |
| `FNIM` | 32 | `OEDV`, a number that seems to be 1, 2 unknown numbers, width, height |
| `EMIT` | 16 | a number that seems to be 1, then how long a frame stays, in 1/10,000 second |
| `MARF` | 28 + data | one frame: 2 numbers that seem to be 1, the four letters of its packing, the size of this header (28), another number that seems to be 1, then the data |

ScummVM takes it for granted that there are three packings in the list.

A pixel has 2 bytes, low byte first, with 5 bits each for red (highest), green and blue. Runs go from left to right and from top to bottom, and can cross the end of a row. A run starts with a byte b:

| Packing | b from 0 to 127 | b from 128 to 255 |
|---|---|---|
| `ELRH` | repeat the next pixel b + 2 times | 256 − b plain pixels |
| `ELHD` | leave b + 1 pixels as they were | 256 − b plain pixels |

So `ELRH` stores a whole picture and `ELHD` the changes to the one before.

## Open questions and notes

- ScummVM names three packings in a comment: VRLE, HRLE and HKEY. Neither reader handles the first one, whose letters are `LRVD`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Zork_Nemesis>
- [ScummVM, `rlf_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/zvision/video/rlf_decoder.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
