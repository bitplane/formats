---
id: baldies-animation
name: "Baldies animation (BAL)"
also_known_as: []
kinds: ["animation"]
extensions: ["bal"]
mime_types: []
platforms: ["DOS"]
developers: ["Creative Edge Software"]
first_released: "1995"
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

# Baldies animation (BAL)

Films without sound from the DOS version of the game Baldies. A picture has 320 × 200 pixels in 256 colours. Later versions of the game for Windows use FLI files.

## How to recognise it

`INAE` at the start and `RLOC` at offset 6

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | converts the films to AVI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [na_game_tool](https://nihav.org/game_tool.html) 0.6.0: `src/input/decoders/bal.rs`, source of a reader

## Samples

The files are part of the game.

## Original software

None recorded yet.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): what later versions of the game use

## Technical specification

From the source of na_game_tool. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `INAE` |
| 4 | 2 | number of pictures |
| 6 | 4 | `RLOC` |
| 10 | 768 | palette: red, green and blue, from 0 to 63 |
| 778 | | the pictures |

After the last picture another `INAE` with its own palette can follow.

Each picture begins with `TCIP` and 4 bytes that aren't known.

**First picture.** Bytes from the top left, row after row. A code of 0 to 127 is followed by that many pixels. After a code above 127, the next byte is repeated (256 − code) times.

**Other pictures.** They change the picture before. The first number (2 bytes) is the first row that changes; 200 means that nothing changes. Then each row, down to the last one, has:

1. where the change begins (2 bytes); 320 means that the row stays as it is, and the next row follows at once
2. the length of the codes (2 bytes); if it is 1, two bytes follow that have no use
3. the codes
4. one more byte if the length is odd

| Code | Meaning |
|---|---|
| 0 | the next byte is the number of pixels to leave out |
| 1–127 | that many pixels follow |
| 128–255 | the next byte is repeated (256 − code) times |

## Open questions and notes

The file doesn't say how fast the film runs. na_game_tool takes 10 pictures in a second.

## Sources

- [TrID's list](https://mark0.net/soft-trid-deflist.html): the same mark
- Date: <https://en.wikipedia.org/wiki/Baldies_(video_game)>
- [na_game_tool](https://nihav.org/game_tool.html)
