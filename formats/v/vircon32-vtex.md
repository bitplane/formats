---
id: vircon32-vtex
name: "Vircon32 texture"
also_known_as: ["V32-VTEX"]
kinds: ["texture"]
extensions: ["vtex"]
mime_types: []
platforms: ["Vircon32"]
developers: ["Carra"]
first_released: "<=2023"
date_basis: "sourced limit: the date of the specification"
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

# Vircon32 texture

Pictures for games on Vircon32, a game console that exists only as a free design and as programs that act like it. The developer's tools make these files from PNG pictures and pack them into the game.

## How to recognise it

`V32-VTEX`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PNG2Vircon](https://github.com/vircon32/ComputerSoftware/blob/9b3f003acfa1cbc38e7dda22ec4fed2351fe1690/DevelopmentTools/PNG2Vircon/png2vircon.cpp) | the maker's tool, writes the files from PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Vircon32 specification, part 9: File formats](https://github.com/vircon32/Vircon32Documents/blob/b68dc2efa7f606b6b09f6d734eb40a9fe5c50f3b/Specification/English/PDF%20documents/Spec%20part%209%20-%20File%20formats.pdf)

## Samples

- [`test.vtex`](https://github.com/vircon32/ComputerSoftware/blob/9b3f003acfa1cbc38e7dda22ec4fed2351fe1690/DevelopmentTools/RomPacker/Tests/test.vtex), a test file of the maker's tools

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the maker's specification and source. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `V32-VTEX` |
| 8 | 4 | width, 1 to 1024 |
| 12 | 4 | height, 1 to 1024 |
| 16 | 4 × width × height | pixels |

A pixel has four bytes: red, green, blue, alpha. Rows run from left to right, the top row first. Nothing is packed. The file ends with the last pixel.

In the console every texture has 1024 × 1024 pixels. The stored picture is its upper left part, and the rest is clear.

## Open questions and notes

None recorded yet.

## Sources

- [Vircon32 specification, part 9: File formats](https://github.com/vircon32/Vircon32Documents/blob/b68dc2efa7f606b6b09f6d734eb40a9fe5c50f3b/Specification/English/PDF%20documents/Spec%20part%209%20-%20File%20formats.pdf), dated January 2023
- [`FileFormats.hpp`](https://github.com/vircon32/ComputerSoftware/blob/9b3f003acfa1cbc38e7dda22ec4fed2351fe1690/VirconDefinitions/FileFormats.hpp)
- Order of the colour bytes: [`png2vircon.cpp`](https://github.com/vircon32/ComputerSoftware/blob/9b3f003acfa1cbc38e7dda22ec4fed2351fe1690/DevelopmentTools/PNG2Vircon/png2vircon.cpp)
