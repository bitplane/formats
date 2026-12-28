---
id: stargunner-flc
name: "Packed FLC film (Stargunner)"
also_known_as: ["sg_flc", "PGBP"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["WizardWorks"]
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
needs: ["extension", "samples"]
---

# Packed FLC film (Stargunner)

Films of the shooting game Stargunner. They are ordinary FLIC films that are packed as a whole with byte pairs.

## How to recognise it

The file starts with the letters `PGBP`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fli.rs`, functions `sg_unpack` and `sg_unpack_chunk`: a reader

## Samples

None recorded yet.

## Original software

- [Stargunner](https://archive.org/details/Stargunner): the full game, given away free later; its data are in one file, `STARGUN.DLT`
- [Stargunner, shareware](https://archive.org/details/msdos_STARGUNNER_shareware): with a smaller `STARGUN.DLT`

The films are not visible in the file lists; they are probably inside `STARGUN.DLT`.
None of them was opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) describes the film inside.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PGBP` |
| 4 | 4 | unpacked size |
| 8 | | pieces |

Each piece has the size of its data (2 bytes) and the data. It unpacks to 4096 bytes, the last one to the rest. All pieces together are a film as described in [FLI / FLC (Autodesk Animator)](../f/fli-flc.md).

**Packing.** The data of a piece are one or more blocks, until all its bytes are there. A block starts with a table: for each of the 256 byte values it says whether the value stands for itself or for a pair of values. The table is filled from value 0 on, with p = 0 at first, until p is 256:

1. Read a byte n. If n is above 0x7F, add n − 0x7F to p; the values skipped stand for themselves. If p is now 256, the table is complete. Otherwise one entry follows. If n is up to 0x7F, n + 1 entries follow.
2. For each entry read a byte a. If a is equal to p, the value stands for itself. Otherwise read a second byte b; the value stands for the pair a, b. Add 1 to p.

Then comes the number of packed bytes in this block (2 bytes) and these bytes. Each is unpacked like this: a value that stands for itself is written. Otherwise it is replaced by its pair, first a, then b, and each of the two is unpacked in the same way. The tool allows for 32 waiting values.

## Open questions and notes

- The packing is known as byte pair encoding.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Stargunner>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
