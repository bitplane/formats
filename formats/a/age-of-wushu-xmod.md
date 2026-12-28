---
id: age-of-wushu-xmod
name: "Age of Wushu model (XMOD)"
also_known_as: ["Age of Wulin model"]
kinds: ["3D model or scene"]
extensions: ["xmod"]
mime_types: []
platforms: ["Windows"]
developers: ["Snail"]
first_released: "<=2012"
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

# Age of Wushu model (XMOD)

Characters and objects of the online game Age of Wushu, called Age of Wulin in Europe. The game's other model format is [GM2](../a/age-of-wushu-gm2.md).

## How to recognise it

Not known. The plug-in reads the first 4 bytes as a mark but doesn't compare them with anything.

## Versions and variants

Byte 4 gives the kind: 0 and 1 are models without bones, 2 models with bones. Within the second kind, flags decide the size of a corner point and the values of a material.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_AgeOfWulin_xmod.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_AgeOfWulin_xmod.py)

## Samples

None recorded yet.

## Original software

- [Client of Age of Wushu](https://archive.org/details/data3_202309), for Windows; whether it is complete was not checked

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Texts have their length in front, 4 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 1 | kind: 0 and 1 without bones, 2 with bones |
| 5 | 1 | not known |
| 6 | 2 | not known |
| 8 | 8 | two numbers, not known |

The name of the model, two numbers and 7 floating-point numbers follow.

**Without bones.** One mesh: some records of 48 bytes, each opened by a number other than −1; the number −1; 6 floating-point numbers; a number that says whether a text follows; two numbers; then number of corner points, corner points of 32 bytes, number of indices, indices of 2 bytes. A material with 6 floating-point numbers, its name and the name of the texture ends the file.

**With bones.** Before the meshes stand records with names and 40 bytes each, ended by −1, then 6 floating-point numbers and the number of meshes. A mesh has:

1. its name, a number, 4 flags of one byte;
2. number of corner points and the corner points;
3. number of indices and the indices, 2 bytes each, three for a triangle;
4. if the record before says so, 32 bytes of weights for each corner point, then the length of a block with bones, and the block;
5. the material: 6 to 13 floating-point numbers, a label, the name of the texture, and up to three more pairs of label and texture, depending on the second flag.

The first flag gives the size of a corner point:

| First flag | Bytes | What is known |
|---|---|---|
| 5, 10, 21 | 32 | position, normal (3 floating-point numbers each), texture coordinates (2) |
| 5, second flag 4 | 24 | position |
| 21, with a second set of flags | 56 | position, normal, texture coordinates at byte 48 |
| 0 | 36 | position |
| 1 | 40 | nothing |
| 85 | 64 | position |

## Open questions and notes

- The reader is full of guesses, and its author marks several values as not understood. The bones and weights are skipped.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Age_of_Wushu>
- [`fmt_AgeOfWulin_xmod.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_AgeOfWulin_xmod.py)
