---
id: reflections-animation
name: "Reflections animation (ANI)"
also_known_as: []
kinds: ["animation"]
extensions: ["ani"]
mime_types: []
platforms: ["Amiga"]
developers: ["Carsten Fuchs"]
first_released: "1989"
date_basis: "sourced limit: the year the program came out"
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

# Reflections animation (ANI)

Films in 256 colours from Reflections, a program for drawing scenes in three dimensions.

## How to recognise it

`ANIM` and the bytes `00 01`. In an [IFF animation](../i/iff-anim.md) the same word stands at offset 8, after `FORM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [na_eofdec](https://nihav.org/eofdec.html) (Rust) | converts the films to AVI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [na_eofdec](https://nihav.org/eofdec.html) 0.1.5: `src/input/decoders/refanim.rs`, source of a reader

## Samples

The [CD of Reflections 3.05 light](https://archive.org/details/reflections_20210324) has animations, by its file list, for example `BLOKAD3D.ANI` and `ENTERP.ANI` in the folder `GALERIE/ANIM`.

## Original software

- [Amiga Reflections](https://archive.org/details/amiga-reflections) (book with disks, German, 1989)
- [Reflections Animator](https://archive.org/details/reflections-animator) (book with disks, German, 1991)
- [Amiga Reflections 3.0](https://archive.org/details/amiga-reflections-3.0) (German, 1995)
- [Reflections 3.05 light](https://archive.org/details/reflections_20210324) (CD, German, 1995)

## Related formats

None known.

## Technical specification

From the source of na_eofdec. Numbers have the high byte first, unless noted.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ANIM` |
| 4 | 2 | version, 1 |
| 6 | 2, 2 | width and height |
| 10 | 2 | number of colours |
| 12 | 2, 2 | number of pictures, twice |
| 16 | | the blocks |

A block begins with its kind (2 bytes) and the number of the picture (4 bytes).

- **Kind 2:** palette of 768 bytes: red, green and blue, from 0 to 255.
- **Kind 3:** 4 bytes that aren't known, then a whole picture, one byte for each pixel, row by row.
- **Kind 1:** 4 bytes that aren't known, the length of the data in units of 4 bytes (4 bytes), and the changes to the picture before.

**Changes** are made in pieces of four pixels side by side. They go down from the top left; after the last row they go on at the top, four pixels further to the right. Each step begins with a number (2 bytes, low byte first) and an order (2 bytes, high byte first):

| Order | Meaning |
|---|---|
| 0, 4 | end |
| 1 | leave out that many pieces |
| 2 | 4 bytes follow, for that many pieces |
| 3 | that many pieces follow, 4 bytes each |

## Open questions and notes

- na_eofdec calls the format only "Reflections animation". That this means the program for the Amiga is taken from the name and from [a note by the PNGCrushCS project](https://github.com/Hawkynt/PNGCrushCS/issues/1363), which speaks of a 3D program.
- The file doesn't seem to say how fast the film runs. na_eofdec takes 10 pictures in a second.

## Sources

- Date: <https://en.wikipedia.org/wiki/Amiga_Reflections>
- [na_eofdec](https://nihav.org/eofdec.html)
