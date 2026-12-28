---
id: colorburst-ii-bst
name: "ColorBurst II picture"
also_known_as: []
kinds: ["raster"]
extensions: ["bst"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Peter Beery", "Andrew Beery"]
first_released: "<=1989"
date_basis: "sourced limit: version 1.2 in a magazine of July 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["documentation", "samples", "software that opens it", "second reader"]
---

# ColorBurst II picture

A picture of the Atari ST program ColorBurst II, which gives every line of the screen its own 16 colours. Only the start of the file is described; how the picture itself is packed is not known.

## How to recognise it

There is no signature. The word at offset 6400 holds the version, 5 or 10 times 2, plus 1 for medium resolution.

## Versions and variants

| Version number in the file | Program |
|---|---|
| 5 | ColorBurst II 1.2 |
| 10 | ColorBurst II 1.3 |

The two versions seem to pack the picture differently. A magazine of 1989 calls 1.2 the last version that will be offered, so it is not clear where 1.3 comes from.

## What opens it

ColorBurst II itself. No program for current systems was found.

## Documentation

- [ColorBurst file format](https://www.temlib.org/AtariForumWiki/index.php?title=ColorBurst_file_format), a page of the Atari Forum wiki
- [Saint Paul Computer Enthusiasts, July 1989](https://archive.org/details/Saint_Paul_Computer_Enthusiasts_1989-07): what the program can do. It has 3200 shades in low and 800 in medium resolution, and holds ten pictures, each with its own palettes. It says nothing about the file

## Samples

None recorded yet.

## Original software

- ColorBurst II 1.2 for the Atari ST, by Peter and Andrew Beery. No copy was found. The magazine below says that its source code, in C, was on the disk "MAST DOM #382"

## Related formats

- [DEGAS image](../d/degas-image.md): the common picture format of the same computer

## Technical specification

All of this comes from one description.

| Offset | Size | Content |
|---|---|---|
| 0 | 6400 | 200 palettes of 16 colours, 2 bytes each: one palette for every line |
| 6400 | 2 | bits 1-15: version number; bit 0: 0 for low, 1 for medium resolution |
| 6402 | rest | the picture, packed; the packing is not described |

The four bits of each colour part stand in plain order, the lowest bit last. The Atari STE itself keeps the lowest bit first.

## Open questions and notes

- The source code of ColorBurst II would show how the picture is packed

## Sources

- Date and authors: [Saint Paul Computer Enthusiasts, July 1989](https://archive.org/details/Saint_Paul_Computer_Enthusiasts_1989-07), a club magazine, on version 1.2
- [ColorBurst file format](https://www.temlib.org/AtariForumWiki/index.php?title=ColorBurst_file_format)
