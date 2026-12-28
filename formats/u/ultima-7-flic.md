---
id: ultima-7-flic
name: "FLI films of Ultima VII"
also_known_as: ["Origin FLI", "origin-fli", "FORM INTR", "FORM ENDG"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Origin Systems"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["extension", "samples"]
---

# FLI films of Ultima VII

Films of the beginning and the end of Ultima VII: The Black Gate. Several FLI films stand one after another in an outer file that looks like IFF.

## How to recognise it

The file starts with `FORM`. At offset 8 stands `INTR` or `ENDG`, at 12 `FLIC`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fli.rs`, function `open_origin`: a reader

## Samples

None recorded yet.

## Original software

- [The Complete Ultima VII](https://archive.org/details/Complete_Ultima_VII_The_1995_Electronic_Arts), Origin Systems, 1995, DOS, disc image: both parts of the game, packed in `ULTIMA7.ZIP` and `SERPENT.ZIP`

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) describes the frames.
- [Origin flic codec (JYV1, RRV1, RRV2)](../o/origin-flic-codec.md) belongs to later games of the maker and works in another way.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FORM` |
| 4 | 4 | size |
| 8 | 4 | `INTR` for the beginning, `ENDG` for the end |
| 12 | | blocks |

A block has the name `FLIC` (4 bytes), the size of its data (4 bytes, high byte first) and the data. If the next offset would be odd, a byte is filled in. The first block with another name ends the film for the reader.

The data are 8 unknown bytes and a complete FLI film with its head of 128 bytes, see [FLI / FLC (Autodesk Animator)](../f/fli-flc.md). Here the numbers have the low byte first. All films of a file have the same width and height. The picture goes on from one film to the next. The end of the block ends each film, not the number of frames in its head. The last piece of a frame can be one byte longer than the frame.

## Open questions and notes

- The tool reads the size at offset 4 with the low byte first and that of a block with the high byte first. The first looks like a slip. It has no effect, because the tool also stops at the end of the file.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_VII:_The_Black_Gate>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
