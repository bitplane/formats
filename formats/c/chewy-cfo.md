---
id: chewy-cfo
name: "CFO film (Chewy: Esc from F5)"
also_known_as: ["CFO video"]
kinds: ["animation"]
extensions: ["tap"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["New Generation Software"]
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
needs: []
---

# CFO film (Chewy: Esc from F5)

Films of the adventure game Chewy: Esc from F5. The frames are those of FLC. Between them stand commands that load music and sound effects and play them. All films lie together in the file `cut.tap`.

## How to recognise it

The file starts with the letters `CFO` and a 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the films in the game, with sound |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`cfo_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/chewy/video/cfo_decoder.cpp): a reader
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fli.rs`, function `open_cfo`: a reader

## Samples

The [CD of 1997](https://archive.org/details/chewy-esc-from-f5) has the file `CUT/CUT.TAP` with the films, by its list. The [demo](https://archive.org/details/ChewyEscfromF5_1020) has `CH_INTRO.FLC`. None of them was opened for this page.

## Original software

- [Chewy: Esc from F5](https://archive.org/details/chewy-esc-from-f5) (CD, 1997)
- [Chewy: Esc von F5](https://archive.org/details/chewy-esc-von-f-5-1995-cdde) (CD, German, 1995)
- [Demo](https://archive.org/details/ChewyEscfromF5_1020) (1995)

None of them was opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) describes the pictures.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `CFO`, 0 |
| 4 | 4 | 0 |
| 8 | 2 | number of frames |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 4 | time of a frame in thousandths of a second |
| 18 | 4 | offset of the first part |

From there the parts follow. Each has the size of its content (4 bytes, without this head), its kind (2 bytes) and the number of pieces (2 bytes), then the pieces.

**Kind 0xF1FA** is a frame. Unlike in FLC, nothing stands between the number of pieces and the first piece. A piece has its size **with** these 6 bytes (4 bytes), its kind (2 bytes) and data. The kinds 4, 7, 15, 16 and 18 are used, see [FLI / FLC (Autodesk Animator)](../f/fli-flc.md).

**Kind 0xFAF1** holds commands. A piece has the size of its data **without** the head (4 bytes), its kind (2 bytes) and data. Numbers have 2 bytes:

| Kind | Data | Meaning |
|---|---|---|
| 1 | delay | fade the picture out |
| 2 | piece of music | load |
| 4 | number of the effect, 0 to 13, then a sound in the VOC format | load |
| 5 | | play the music |
| 8 | | stop the music |
| 9 | | wait for the end of the music |
| 10 | volume, up to 63 | volume of the music |
| 13 | effect, channel, volume, repeats | play an effect. 0 repeats means once, 255 without end |
| 14 | volume, up to 63 | volume of all effects |
| 15 | channel, volume | volume of a channel |
| 16 | number of the effect | forget it |
| 18 | one number | fade the music out |
| 19 | channel, balance, 63 is the middle | place between left and right |
| 21 | | clear the screen |

ScummVM also has names for the kinds 0 (fade in), 3 (load raw sound), 6 (play a sequence), 7 (play a pattern), 11 (repeat), 12 (play raw sound), 17 (fade the music in) and 20 (speed), but the films of the game don't use them.

## Open questions and notes

- The Rust tool takes 10 thousandths of a second if the time is 0.
- The two readers agree on the pictures. The Rust tool leaves out all parts of the kind 0xFAF1. How a command changes the count of frames isn't told alike: ScummVM counts each part with commands as a frame, the Rust tool doesn't.

## Sources

- Date: <https://en.wikipedia.org/wiki/Chewy:_Esc_from_F5>
- [`cfo_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/chewy/video/cfo_decoder.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
