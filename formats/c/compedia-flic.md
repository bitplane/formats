---
id: compedia-flic
name: "FLIC film of Compedia"
also_known_as: []
kinds: ["animation"]
extensions: ["flc", "fli"]
mime_types: []
platforms: []
developers: ["Compedia"]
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
needs: ["date", "platform", "samples", "original software"]
---

# FLIC film of Compedia

A form of FLC in which each frame is a whole picture packed with LZSS. It can't be shown by ordinary players.

## How to recognise it

The bytes at offset 4 are 66 AF.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fli.rs`, functions `open_fli_core` and `lz32_unpack`: a reader

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for games of Compedia. It has several, such as [Casper: Geheimnis im Schloss](https://archive.org/details/Casper_-_Geheimnis_im_Schloss-DE-trgf) of 2006, but which games use this film is not known.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) describes head and frames.

## Technical specification

The film has the head of 128 bytes and the frames of FLC, see [FLI / FLC (Autodesk Animator)](../f/fli-flc.md), with the signature 0xAF66. A frame holds only these two kinds of pieces:

| Kind | Data |
|---|---|
| 100 | picture |
| 110 | colours from number 0 on, red, green, blue up to 63, up to the end of the piece |

**Picture.** Unpacked there are width × height pixels, row by row from the top.

The packed data mix single bits and whole bytes. Bits are taken from numbers of 4 bytes (low byte first), the lowest bit first. A new number is read at the present place when a bit is needed and none is left. Everything else is read at the present place too.

| Bits | Meaning |
|---|---|
| 0 | a plain byte follows |
| 1 0 a b | copy of 2 × a + b + 2 bytes. A byte follows, and the distance is 256 − byte |
| 1 1 | copy. A number v of 2 bytes follows, low byte first. The distance is 8192 − v / 8, rounded down, and the length comes from the low 3 bits |

| Low 3 bits of v | Length |
|---|---|
| 1 to 7 | this number + 2 |
| 0 | a byte n follows. 0 is the end of the data. With 7 or more the length is n. With 1 to 6 the length follows as a number of 2 bytes |

A distance of 1 means the last byte. A copy can go on into the bytes that it has just written.

## Open questions and notes

- The source names Compedia only as the kind of file. Which program used it isn't told.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
